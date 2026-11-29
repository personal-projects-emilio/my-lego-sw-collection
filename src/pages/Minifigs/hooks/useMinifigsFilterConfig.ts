import { useMemo } from 'react'

import { useCollection } from 'hooks'
import type { FilterOption, ItemsFilterConfig } from 'types/itemsFilter'
import type { CollectionMinifig } from 'types/minifigs'
import {
  mapMinifigFieldsToGetters,
  mapVocabularyFieldsToGetters,
  toSetIdOption,
} from 'utils/itemsFilter'

const useMinifigsFilterConfig = (): ItemsFilterConfig<CollectionMinifig> => {
  const { setsList } = useCollection()

  return useMemo(() => {
    const mapMinifigIdsToSets = new Map<string, FilterOption[]>()
    for (const { content, id, name } of setsList ?? [])
      for (const minifig of content.minifigs)
        mapMinifigIdsToSets.set(minifig.id, [
          ...(mapMinifigIdsToSets.get(minifig.id) ?? []),
          toSetIdOption({ id, name }),
        ])

    return {
      getBooleanValues: { owned: ({ owned }) => owned.total > 0 },
      getListValues: {
        ...mapMinifigFieldsToGetters,
        ...mapVocabularyFieldsToGetters,
        setId: ({ id }) => mapMinifigIdsToSets.get(id) ?? [],
      },
    }
  }, [setsList])
}

export default useMinifigsFilterConfig
