import type { ItemsFilterConfig } from 'types/itemsFilter'
import type { CollectionMinifig } from 'types/minifigs'
import { minifigListGetters } from 'utils/itemsFilter'

export const looseMinifigsFilterConfig = {
  getBooleanValues: {},
  getListValues: minifigListGetters,
} satisfies ItemsFilterConfig<CollectionMinifig>
