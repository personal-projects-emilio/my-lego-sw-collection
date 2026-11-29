import type { ItemsFilterConfig } from 'types/itemsFilter'
import type { CollectionMinifig } from 'types/minifigs'
import { mapMinifigFieldsToGetters } from 'utils/itemsFilter'

export const looseMinifigsFilterConfig = {
  getBooleanValues: {},
  getListValues: mapMinifigFieldsToGetters,
} satisfies ItemsFilterConfig<CollectionMinifig>
