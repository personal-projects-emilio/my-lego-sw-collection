import { useCallback } from 'react'

import { useMutation } from '@tanstack/react-query'
import { mutateSets, setSetsQueryData, useSetsQuery } from 'api/sets'
import { useAuth } from 'providers/AuthProvider'
import { useSnackbar } from 'providers/SnackbarProvider'
import type { Set, SetsList } from 'types/sets'
import { assert, isNotNullOrUndefined } from 'utils/typescript'

const useSetsMutations = () => {
  const { data: setsList } = useSetsQuery()
  const { isOwner } = useAuth()
  const showSnackbar = useSnackbar()

  const { mutateAsync, isPending } = useMutation({
    mutationFn: mutateSets,
    onSuccess: ({ data }) => setSetsQueryData(data),
  })

  const addSet = useCallback(
    async (set: Set) => {
      assert(isNotNullOrUndefined(setsList))

      const updatedSetsList = [...setsList, set].sort((a, b) =>
        String(a.id).localeCompare(String(b.id), undefined, { numeric: true })
      )

      if (!isOwner) {
        setSetsQueryData(updatedSetsList)
        return
      }

      await mutateAsync(updatedSetsList).catch((cause: unknown) => {
        showSnackbar({ message: 'Unable to add the set', cause })
        throw cause
      })
    },
    [isOwner, setsList, mutateAsync, showSnackbar]
  )

  const deleteSet = useCallback(
    async (setId: Set['id']) => {
      assert(isNotNullOrUndefined(setsList))

      const updatedSetsList = setsList.filter(({ id }) => id !== setId)

      if (!isOwner) {
        setSetsQueryData(updatedSetsList)
        return
      }

      await mutateAsync(updatedSetsList).catch((cause: unknown) => {
        showSnackbar({ message: 'Unable to delete the set', cause })
        throw cause
      })
    },
    [isOwner, setsList, mutateAsync, showSnackbar]
  )

  const editSet = useCallback(
    async ({ newSet, previousSet }: { newSet: Set; previousSet: Set }) => {
      assert(isNotNullOrUndefined(setsList))

      const updatedSetsList = setsList
        .filter(({ id }) => id !== previousSet.id)
        .concat(newSet)
        .sort((a, b) =>
          String(a.id).localeCompare(String(b.id), undefined, {
            numeric: true,
          })
        )

      if (!isOwner) {
        setSetsQueryData(updatedSetsList)
        return
      }

      await mutateAsync(updatedSetsList).catch((cause: unknown) => {
        showSnackbar({ message: 'Unable to edit the set', cause })
        throw cause
      })
    },
    [isOwner, setsList, mutateAsync, showSnackbar]
  )

  const editSetsList = useCallback(
    async (newSetsList: SetsList) => {
      assert(isNotNullOrUndefined(setsList))

      if (!isOwner) {
        setSetsQueryData(newSetsList)
        return
      }

      await mutateAsync(newSetsList)
    },
    [isOwner, setsList, mutateAsync]
  )

  return {
    addSet,
    deleteSet,
    editSet,
    editSetsList,
    isPending,
  }
}

export default useSetsMutations
