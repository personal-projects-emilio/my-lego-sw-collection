import { useCallback } from 'react'

import { useMutation } from '@tanstack/react-query'
import {
  mutateMinifigs,
  setMinifigsQueryData,
  useMinifigsQuery,
} from 'api/minifigs'
import { useSetsQuery } from 'api/sets'
import useLooseMinifigsMutations from 'pages/LooseMinifigs/useLooseMinifigsMutations'
import { useSetsMutations } from 'pages/Sets/hooks'
import { useAuth } from 'providers/AuthProvider'
import { useSnackbar } from 'providers/SnackbarProvider'
import type { Minifig, MinifigsList } from 'types/minifigs'
import {
  renameLooseMinifig,
  renameMinifigInSets,
  updateLooseMinifig,
} from 'utils/lego'
import { assert, isNotNullOrUndefined } from 'utils/typescript'

const useMinifigsMutations = () => {
  const { data: minifigsList } = useMinifigsQuery()
  const { idToken } = useAuth()
  const showSnackbar = useSnackbar()
  const { data: setsList } = useSetsQuery()
  const { editSetsList } = useSetsMutations()
  const { editLooseMinifigsList, looseMinifigsList } =
    useLooseMinifigsMutations()

  const { mutateAsync, isPending } = useMutation({
    mutationFn: (data: MinifigsList) => mutateMinifigs(data),
    onSuccess: ({ data }) => setMinifigsQueryData(data),
  })

  const addMinifig = useCallback(
    async (minifig: Minifig) => {
      assert(isNotNullOrUndefined(minifigsList))

      const updatedMinifigsList = [...minifigsList, minifig].sort((a, b) =>
        a.id.localeCompare(b.id)
      )

      if (!idToken) {
        setMinifigsQueryData(updatedMinifigsList)
        return
      }

      await mutateAsync(updatedMinifigsList).catch((cause: unknown) => {
        showSnackbar({ message: 'Unable to add the minifig', cause })
        throw cause
      })
    },
    [idToken, minifigsList, mutateAsync, showSnackbar]
  )

  const deleteMinifig = useCallback(
    async (minifigId: Minifig['id']) => {
      assert(isNotNullOrUndefined(minifigsList))

      const updatedMinifigsList = minifigsList.filter(
        ({ id }) => id !== minifigId
      )

      if (!idToken) {
        setMinifigsQueryData(updatedMinifigsList)
        return
      }

      try {
        await mutateAsync(updatedMinifigsList)
        if (looseMinifigsList?.some(({ id }) => id === minifigId)) {
          await editLooseMinifigsList(
            updateLooseMinifig({
              looseMinifigsList,
              minifigId,
              changes: { quantity: 0 },
            })
          )
        }
      } catch (cause) {
        showSnackbar({ message: 'Unable to delete the minifig', cause })
        throw cause
      }
    },
    [
      idToken,
      minifigsList,
      mutateAsync,
      looseMinifigsList,
      editLooseMinifigsList,
      showSnackbar,
    ]
  )

  const editMinifig = useCallback(
    async ({
      newMinifig,
      previousMinifig,
    }: {
      newMinifig: Minifig
      previousMinifig: Minifig
    }) => {
      assert(isNotNullOrUndefined(minifigsList))

      const updatedMinifigsList = minifigsList
        .filter(({ id }) => id !== previousMinifig.id)
        .concat(newMinifig)
        .sort((a, b) => a.id.localeCompare(b.id))
      const renamedSetsList =
        setsList && previousMinifig.id !== newMinifig.id
          ? renameMinifigInSets({
              setsList,
              previousId: previousMinifig.id,
              newId: newMinifig.id,
            })
          : setsList

      try {
        if (!idToken) {
          setMinifigsQueryData(updatedMinifigsList)
        } else {
          await mutateAsync(updatedMinifigsList)
        }
        if (renamedSetsList && renamedSetsList !== setsList) {
          await editSetsList(renamedSetsList)
        }
        if (looseMinifigsList && previousMinifig.id !== newMinifig.id) {
          const renamedLooseMinifigsList = renameLooseMinifig({
            looseMinifigsList,
            previousId: previousMinifig.id,
            newId: newMinifig.id,
          })
          if (renamedLooseMinifigsList !== looseMinifigsList) {
            await editLooseMinifigsList(renamedLooseMinifigsList)
          }
        }
      } catch (cause) {
        showSnackbar({ message: 'Unable to edit the minifig', cause })
        throw cause
      }
    },
    [
      idToken,
      minifigsList,
      mutateAsync,
      setsList,
      editSetsList,
      looseMinifigsList,
      editLooseMinifigsList,
      showSnackbar,
    ]
  )

  const editMinifigsList = useCallback(
    async (newMinifigsList: MinifigsList) => {
      assert(isNotNullOrUndefined(minifigsList))

      if (!idToken) {
        setMinifigsQueryData(newMinifigsList)
        return
      }

      await mutateAsync(newMinifigsList)
    },
    [idToken, minifigsList, mutateAsync]
  )

  return {
    addMinifig,
    deleteMinifig,
    editMinifig,
    editMinifigsList,
    isPending,
  }
}

export default useMinifigsMutations
