import { useEffect, useRef, useState } from 'react'

import { useQueryClient } from '@tanstack/react-query'
import { getFilterQueryKey, saveFilter, useFilterQuery } from 'api/filter'
import debounce from 'lodash/debounce'
import { useAuth } from 'providers/AuthProvider'
import type { FilterSearch } from 'types/itemsFilter'
import {
  parseFilterSearch,
  pickFilterSearch,
  toFilterSearch,
} from 'utils/itemsFilter'

const saveDelay = 400

const useFilterSync = ({
  filterSearch,
  setFilterSearch,
}: {
  filterSearch: FilterSearch
  setFilterSearch: (search: FilterSearch) => void
}) => {
  const { idToken, userId } = useAuth()
  const queryClient = useQueryClient()
  const { isSuccess } = useFilterQuery()
  const restoredUserId = useRef<string>(undefined)
  const lastSaved = useRef<string>(undefined)
  const [debouncedSave] = useState(() =>
    debounce((target: Parameters<typeof saveFilter>[0]) => {
      saveFilter(target).catch((saveFailure) =>
        console.error('Unable to save the filter', saveFailure)
      )
    }, saveDelay)
  )

  useEffect(() => () => void debouncedSave.flush(), [debouncedSave])

  useEffect(() => {
    if (!isSuccess || !userId || !idToken) return
    if (restoredUserId.current !== userId) {
      restoredUserId.current = userId
      const saved = queryClient.getQueryData<FilterSearch | null>(
        getFilterQueryKey(userId)
      )
      lastSaved.current = JSON.stringify(pickFilterSearch(saved ?? {}))
      if (saved) {
        setFilterSearch(toFilterSearch(parseFilterSearch(saved)))
        return
      }
    }
    const key = JSON.stringify(filterSearch)
    if (key === lastSaved.current) return
    lastSaved.current = key
    debouncedSave({ filter: filterSearch, idToken, userId })
  }, [
    debouncedSave,
    filterSearch,
    idToken,
    isSuccess,
    queryClient,
    setFilterSearch,
    userId,
  ])
}

export default useFilterSync
