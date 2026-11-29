import type { ItemsFilterConfig } from 'types/itemsFilter'
import type { CollectionSet } from 'types/sets'
import {
  mapVocabularyFieldsToGetters,
  toFilterOptions,
  toMinifigIdOption,
  toSetIdOption,
} from 'utils/itemsFilter'
import { isSetRetired } from 'utils/lego'

export const setsFilterConfig = {
  getBooleanValues: {
    owned: ({ ownedQuantity }) => ownedQuantity > 0,
    retired: (set) => isSetRetired(set),
  },
  getListValues: {
    characterName: ({ content }) =>
      toFilterOptions(
        content.minifigs.map(({ characterName }) => characterName)
      ),
    minifigId: ({ content }) => content.minifigs.map(toMinifigIdOption),
    setId: (set) => [toSetIdOption(set)],
    subtheme: ({ subtheme }) => toFilterOptions([subtheme]),
    ...mapVocabularyFieldsToGetters,
  },
} satisfies ItemsFilterConfig<CollectionSet>
