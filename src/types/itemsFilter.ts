import type { filterSearchSchema } from 'constants/routes'
import type {
  booleanFilterFields,
  filterFieldDefinitions,
} from 'utils/itemsFilter'
import type { output } from 'zod'

export type FilterField = (typeof filterFieldDefinitions)[number]['field']

export type BooleanFilterField = (typeof booleanFilterFields)[number]

export type ListFilterField = Exclude<FilterField, BooleanFilterField>

export type FilterCategory = 'set' | 'minifig' | 'shared'

export type ItemsFilter = Record<ListFilterField, string[]> &
  Record<BooleanFilterField, boolean | null> & {
    disabledFields: FilterField[]
    search: string
  }

export type FilterSearch = output<typeof filterSearchSchema>

export type FilterParam = keyof FilterSearch

export type FilterOption = { label: string; value: string }

export type ItemsFilterConfig<Item> = {
  getBooleanValues: Partial<Record<BooleanFilterField, (item: Item) => boolean>>
  getListValues: Partial<
    Record<ListFilterField, (item: Item) => FilterOption[]>
  >
}

export type ColumnFilterActions = {
  fields: FilterField[]
  isFieldFiltered: (field: FilterField) => boolean
  openFieldFilter: (request: FilterRequest) => void
}

export type FilterRequest = {
  anchorElement: Element
  field: FilterField
}
