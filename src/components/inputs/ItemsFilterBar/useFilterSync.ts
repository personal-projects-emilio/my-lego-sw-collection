import { useEffect, useState } from 'react'

import { useQueryClient } from '@tanstack/react-query'
import { getFilterQueryKey, saveFilter, useFilterQuery } from 'api/filter'
import { auth } from 'api/firebase'
import { onAuthStateChanged } from 'firebase/auth'
import debounce from 'lodash/debounce'
import { useAuth } from 'providers/AuthProvider'
import { useSnackbar } from 'providers/SnackbarProvider'
import type { FilterSearch } from 'types/itemsFilter'
import {
  parseFilterSearch,
  pickFilterSearch,
  toFilterSearch,
} from 'utils/itemsFilter'

const saveDelay = 400

let restoredUserId: string | undefined
let lastSaved: string | undefined

onAuthStateChanged(auth, () => {
  restoredUserId = undefined
  lastSaved = undefined
})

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
  const showSnackbar = useSnackbar()
  const [debouncedSave] = useState(() =>
    debounce((target: Parameters<typeof saveFilter>[0]) => {
      saveFilter(target).catch((cause: unknown) =>
        showSnackbar({ message: 'Unable to save the filter', cause })
      )
    }, saveDelay)
  )

  useEffect(() => () => void debouncedSave.flush(), [debouncedSave])

  useEffect(() => {
    if (!isSuccess || !userId || !idToken) return
    if (restoredUserId !== userId) {
      restoredUserId = userId
      const saved = queryClient.getQueryData<FilterSearch | null>(
        getFilterQueryKey(userId)
      )
      lastSaved = JSON.stringify(pickFilterSearch(saved ?? {}))
      if (saved) {
        setFilterSearch(toFilterSearch(parseFilterSearch(saved)))
        return
      }
    }
    const key = JSON.stringify(filterSearch)
    if (key === lastSaved) return
    lastSaved = key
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
