import assert from 'node:assert/strict'
import type {
  FilterSearch,
  ItemsFilter,
  ItemsFilterConfig,
} from 'types/itemsFilter'
import { test } from 'vitest'

import {
  doesItemPass,
  emptyItemsFilter,
  getActiveFields,
  getAppliedFilter,
  getConfigFields,
  getFieldLabel,
  getFilterOptions,
  getKnownSetIds,
  getRemovedValuesNotice,
  hasFilterSearch,
  parseFilterSearch,
  pickFilterSearch,
  removeInactiveDisabledFields,
  removeUnknownValues,
  toFilterSearch,
} from './itemsFilter.ts'

type Item = {
  id: string
  minifigs: string[]
  owned: boolean
  subtheme: string
  tags: string[]
}

const items: Item[] = [
  {
    id: '75192',
    minifigs: ['sw0001', 'sw0002'],
    owned: true,
    subtheme: 'Ultimate Collector Series',
    tags: ['vehicle'],
  },
  {
    id: '75313',
    minifigs: ['sw0003'],
    owned: false,
    subtheme: 'Ultimate Collector Series',
    tags: ['vehicle', 'walker'],
  },
  {
    id: '75257',
    minifigs: ['sw0001'],
    owned: true,
    subtheme: 'Episode IX',
    tags: [],
  },
]

const config = {
  getBooleanValues: { owned: ({ owned }) => owned },
  getListValues: {
    minifigId: ({ minifigs }) =>
      minifigs.map((value) => ({ label: value, value })),
    setId: ({ id }) => [{ label: `${id} · set`, value: id }],
    subtheme: ({ subtheme }) => [{ label: subtheme, value: subtheme }],
    tags: ({ tags }) => tags.map((value) => ({ label: value, value })),
  },
} satisfies ItemsFilterConfig<Item>

test.for([
  { search: {}, passing: ['75192', '75313', '75257'] },
  { search: { setId: '75192,75257' }, passing: ['75192', '75257'] },
  { search: { setId: 75313 }, passing: ['75313'] },
  { search: { minifigId: 'sw0001' }, passing: ['75192', '75257'] },
  { search: { owned: true }, passing: ['75192', '75257'] },
  { search: { owned: false }, passing: ['75313'] },
  { search: { tags: 'walker' }, passing: ['75313'] },
  { search: { owned: true, tags: 'vehicle' }, passing: ['75192'] },
  {
    search: { owned: true, off: 'owned' },
    passing: ['75192', '75313', '75257'],
  },
  { search: { retired: true }, passing: ['75192', '75313', '75257'] },
] satisfies { search: FilterSearch; passing: string[] }[])(
  'doesItemPass with $search keeps $passing',
  ({ search, passing }) => {
    const filter = getAppliedFilter(parseFilterSearch(search))
    assert.deepEqual(
      items
        .filter((item) => doesItemPass({ config, filter, item }))
        .map(({ id }) => id),
      passing
    )
  }
)

test.for([
  { search: {}, expected: {} },
  { search: { q: 'falcon' }, expected: { q: 'falcon' } },
  { search: { q: 75192 }, expected: { q: 75192 } },
  { search: { setId: '1,2' }, expected: { setId: '1,2' } },
  { search: { owned: false }, expected: { owned: false } },
  { search: { character: 'Han Solo' }, expected: { character: 'Han Solo' } },
  {
    search: { character: 'Clone Trooper%2C 501st,100%25 Yoda' },
    expected: { character: 'Clone Trooper%2C 501st,100%25 Yoda' },
  },
  {
    search: { off: 'tags,unknown', tags: 'vehicle' },
    expected: { off: 'tags', tags: 'vehicle' },
  },
] satisfies { search: FilterSearch; expected: FilterSearch }[])(
  'parseFilterSearch then toFilterSearch turns $search into $expected',
  ({ search, expected }) => {
    assert.deepEqual(
      pickFilterSearch(toFilterSearch(parseFilterSearch(search))),
      expected
    )
  }
)

test.for([
  { values: ['Han Solo'], param: 'Han Solo' },
  {
    values: ['Clone Trooper, 501st', 'Yoda'],
    param: 'Clone Trooper%2C 501st,Yoda',
  },
  { values: ['100% Yoda'], param: '100%25 Yoda' },
  { values: ['a%2Cb'], param: 'a%252Cb' },
])('list value $values round-trips through $param', ({ values, param }) => {
  const search = toFilterSearch({ ...emptyItemsFilter, characterName: values })
  assert.equal(search.character, param)
  assert.deepEqual(parseFilterSearch(search).characterName, values)
})

test.for([
  { search: {}, expected: false },
  { search: { q: 'falcon' }, expected: true },
  { search: { owned: false }, expected: true },
] satisfies { search: FilterSearch; expected: boolean }[])(
  'hasFilterSearch is $expected for $search',
  ({ search, expected }) => {
    assert.equal(hasFilterSearch(search), expected)
  }
)

test('removeInactiveDisabledFields drops fields that are no longer set', () => {
  assert.deepEqual(
    removeInactiveDisabledFields({
      ...emptyItemsFilter,
      disabledFields: ['tags', 'owned'],
      owned: false,
    }).disabledFields,
    ['owned']
  )
})

test('getActiveFields lists the set fields of a page', () => {
  assert.deepEqual(
    getActiveFields({
      fields: getConfigFields(config),
      filter: parseFilterSearch({ owned: false, setId: '1', retired: true }),
    }),
    ['setId', 'owned']
  )
})

test('getConfigFields keeps the canonical order', () => {
  assert.deepEqual(getConfigFields(config), [
    'minifigId',
    'setId',
    'subtheme',
    'owned',
    'tags',
  ])
})

test('getFilterOptions dedupes and sorts by label', () => {
  assert.deepEqual(
    getFilterOptions({ getValues: config.getListValues.subtheme!, items }),
    [
      { label: 'Episode IX', value: 'Episode IX' },
      {
        label: 'Ultimate Collector Series',
        value: 'Ultimate Collector Series',
      },
    ]
  )
})

test.for([
  { field: 'tags', label: 'Tags' },
  { field: 'setId', label: 'Set ID' },
  { field: 'owned', label: 'Owned' },
  { field: 'characterName', label: 'Character' },
] as const)('getFieldLabel of $field is $label', ({ field, label }) => {
  assert.equal(getFieldLabel(field), label)
})

test.for([
  { filter: { setId: ['75192'] }, expected: { setId: 75192 } },
  { filter: { setId: ['75192', '75193'] }, expected: { setId: '75192,75193' } },
  { filter: { setId: ['007'] }, expected: { setId: '007' } },
  { filter: { search: '42' }, expected: { q: 42 } },
])(
  'toFilterSearch writes $filter as $expected so URLs stay readable',
  ({ filter, expected }) => {
    assert.deepEqual(
      pickFilterSearch(toFilterSearch({ ...emptyItemsFilter, ...filter })),
      expected
    )
  }
)

test.for([
  {
    name: 'drops a deleted set ID and keeps the others',
    filter: { setId: ['75192', '1'] },
    expected: { setId: ['75192'] },
  },
  {
    name: 'drops the disabled flag of a field left empty',
    filter: { setId: ['1'], disabledFields: ['setId'] },
    expected: { setId: [], disabledFields: [] },
  },
  {
    name: 'keeps values of a field with no known values given',
    filter: { subtheme: ['Gone'] },
    expected: { subtheme: ['Gone'] },
  },
  {
    name: 'drops a deleted tag',
    filter: { tags: ['vehicle', 'deleted'] },
    expected: { tags: ['vehicle'] },
  },
] satisfies {
  name: string
  filter: Partial<ItemsFilter>
  expected: Partial<ItemsFilter>
}[])('removeUnknownValues $name', ({ filter, expected }) => {
  assert.deepEqual(
    removeUnknownValues({
      filter: { ...emptyItemsFilter, ...filter },
      mapFieldsToKnownValues: {
        setId: new Set(['75192']),
        tags: new Set(['vehicle']),
      },
    }),
    { ...emptyItemsFilter, ...expected }
  )
})

test('removeUnknownValues returns the same filter when nothing is unknown', () => {
  const filter = { ...emptyItemsFilter, setId: ['75192'] }
  assert.equal(
    removeUnknownValues({
      filter,
      mapFieldsToKnownValues: { setId: new Set(['75192']) },
    }),
    filter
  )
})

test.for([
  {
    name: 'returns nothing when no value was removed',
    filter: { setId: ['75192'] },
    cleanedFilter: { setId: ['75192'] },
    expected: undefined,
  },
  {
    name: 'names the removed values of one field',
    filter: { setId: ['75192', '1', '2'] },
    cleanedFilter: { setId: ['75192'] },
    expected:
      'Removed from the filter because they no longer exist: Set ID: 1, 2',
  },
  {
    name: 'lists each field with removed values',
    filter: { setId: ['1'], tags: ['vehicle', 'deleted'] },
    cleanedFilter: { tags: ['vehicle'] },
    expected:
      'Removed from the filter because they no longer exist: Set ID: 1; Tags: deleted',
  },
] satisfies {
  name: string
  filter: Partial<ItemsFilter>
  cleanedFilter: Partial<ItemsFilter>
  expected: string | undefined
}[])('getRemovedValuesNotice $name', ({ filter, cleanedFilter, expected }) => {
  assert.equal(
    getRemovedValuesNotice({
      filter: { ...emptyItemsFilter, ...filter },
      cleanedFilter: { ...emptyItemsFilter, ...cleanedFilter },
    }),
    expected
  )
})

test.for([
  {
    name: 'checks only the collection when logged out',
    isLoggedIn: false,
    resaleSetIds: undefined,
    expected: ['75192'],
  },
  {
    name: 'knows nothing yet while the resale sets load',
    isLoggedIn: true,
    resaleSetIds: undefined,
    expected: undefined,
  },
  {
    name: 'adds every resale set once loaded',
    isLoggedIn: true,
    resaleSetIds: [10179, '75313'],
    expected: ['75192', '10179', '75313'],
  },
] satisfies {
  name: string
  isLoggedIn: boolean
  resaleSetIds?: Array<number | string>
  expected?: string[]
}[])('getKnownSetIds $name', ({ isLoggedIn, resaleSetIds, expected }) => {
  assert.deepEqual(
    getKnownSetIds({
      isLoggedIn,
      resaleSetIds,
      setIdOptions: [{ label: '75192 · Millennium Falcon', value: '75192' }],
    }),
    expected && new Set(expected)
  )
})
