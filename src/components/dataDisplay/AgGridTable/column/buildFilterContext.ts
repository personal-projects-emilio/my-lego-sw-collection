import type { FilterField } from 'types/itemsFilter'

export const buildFilterContext = (filterField: FilterField) => ({
  filterField,
})
