import { useMemo } from 'react'

import type { FilterOption, ListFilterField } from 'types/itemsFilter'
import {
  getFilterOptions,
  toFilterOptions,
  toMinifigIdOption,
  toSetIdOption,
} from 'utils/itemsFilter'

import useCollection from './useCollection'

const useCollectionOptions = () => {
  const { minifigsList, setsList } = useCollection()

  return useMemo(() => {
    const sets = setsList ?? []
    const minifigs = minifigsList ?? []
    return {
      characterName: getFilterOptions({
        getValues: ({ characterName }) => toFilterOptions([characterName]),
        items: minifigs,
      }),
      minifigId: getFilterOptions({
        getValues: (minifig) => [toMinifigIdOption(minifig)],
        items: minifigs,
      }),
      setId: getFilterOptions({
        getValues: (set) => [toSetIdOption(set)],
        items: sets,
      }),
      subtheme: getFilterOptions({
        getValues: ({ subtheme }) => toFilterOptions([subtheme]),
        items: sets,
      }),
    } satisfies Partial<Record<ListFilterField, FilterOption[]>>
  }, [minifigsList, setsList])
}

export default useCollectionOptions
