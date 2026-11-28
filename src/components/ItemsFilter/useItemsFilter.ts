import { useCallback, useDeferredValue, useMemo, useState } from 'react'

import { useNavigate, useSearch } from '@tanstack/react-router'
import type { IRowNode } from 'ag-grid-community'
import { useCollectionOptions } from 'hooks'
import type {
  ColumnFilterActions,
  FilterOption,
  FilterRequest,
  FilterSearch,
  ItemsFilter,
  ItemsFilterConfig,
  ListFilterField,
} from 'types/itemsFilter'
import {
  doesItemPass,
  emptyItemsFilter,
  filterFieldDefinitions,
  getActiveFields,
  getAppliedFilter,
  getConfigFields,
  getFilterOptions,
  getOptionsByField,
  isListFilterField,
  parseFilterSearch,
  pickFilterSearch,
  removeInactiveDisabledFields,
  toFilterSearch,
} from 'utils/itemsFilter'

import useFilterSync from './useFilterSync'

const noItems: never[] = []

const useItemsFilter = <Item>({
  config,
  items = noItems,
}: {
  config: ItemsFilterConfig<Item>
  items?: Item[]
}) => {
  const search: FilterSearch = useSearch({ strict: false })
  const navigate = useNavigate()
  const filterSearchKey = JSON.stringify(pickFilterSearch(search))
  const filterSearch = useMemo(
    (): FilterSearch => JSON.parse(filterSearchKey),
    [filterSearchKey]
  )
  const filter = useMemo(() => parseFilterSearch(filterSearch), [filterSearch])
  const [request, setRequest] = useState<FilterRequest>()

  const setFilterSearch = useCallback(
    (next: FilterSearch) =>
      void navigate({
        to: '.',
        search: (previous: FilterSearch) => ({ ...previous, ...next }),
        replace: true,
      }),
    [navigate]
  )
  const onChange = useCallback(
    (next: ItemsFilter) =>
      setFilterSearch(toFilterSearch(removeInactiveDisabledFields(next))),
    [setFilterSearch]
  )

  useFilterSync({ filterSearch, setFilterSearch })

  const fields = useMemo(() => getConfigFields(config), [config])
  const { q, ...fieldsSearch } = filterSearch
  const fieldsSearchKey = useDeferredValue(JSON.stringify(fieldsSearch))
  const quickFilterText = useDeferredValue(q === undefined ? '' : String(q))
  const appliedFilter = useMemo(
    () => getAppliedFilter(parseFilterSearch(JSON.parse(fieldsSearchKey))),
    [fieldsSearchKey]
  )
  const appliedFields = getActiveFields({ fields, filter: appliedFilter })
  const appliedFieldsKey = appliedFields.join()

  const collectionOptions: Partial<Record<ListFilterField, FilterOption[]>> =
    useCollectionOptions()
  const mapFieldsToOptions = useMemo(() => {
    const pageOptions = getOptionsByField({ config, items })
    return Object.fromEntries(
      filterFieldDefinitions.flatMap(({ field }) =>
        isListFilterField(field)
          ? [
              [
                field,
                getFilterOptions({
                  getValues: (options: FilterOption[]) => options,
                  items: [
                    collectionOptions[field] ?? [],
                    pageOptions[field] ?? [],
                  ],
                }),
              ],
            ]
          : []
      )
    )
  }, [collectionOptions, config, items])

  const isExternalFilterPresent = useCallback(
    () => appliedFieldsKey !== '',
    [appliedFieldsKey]
  )
  const doesExternalFilterPass = useCallback(
    ({ data }: IRowNode<Item>) =>
      !data || doesItemPass({ config, filter: appliedFilter, item: data }),
    [appliedFilter, config]
  )

  const columnFilter = useMemo(
    (): ColumnFilterActions => ({
      fields,
      isFieldFiltered: (field) => appliedFieldsKey.split(',').includes(field),
      openFieldFilter: setRequest,
    }),
    [appliedFieldsKey, fields]
  )

  return {
    barProps: {
      fields,
      filter,
      mapFieldsToOptions,
      onChange,
      request,
    },
    gridProps: {
      columnFilter,
      doesExternalFilterPass,
      isExternalFilterPresent,
      onReset: () => onChange(emptyItemsFilter),
      quickFilterText,
    },
  }
}

export default useItemsFilter
