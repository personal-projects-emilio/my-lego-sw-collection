import { useCallback } from 'react'

import { useMutation } from '@tanstack/react-query'
import { queryClient } from 'api'
import { queryKeys } from 'api/api.constants'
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

type CascadeStep = {
  save: () => Promise<void>
  restore: () => Promise<void>
}

const useMinifigsMutations = () => {
  const { data: minifigsList } = useMinifigsQuery()
  const { isOwner } = useAuth()
  const showSnackbar = useSnackbar()
  const { data: setsList } = useSetsQuery()
  const { editSetsList, isPending: isSavingSets } = useSetsMutations()
  const {
    editLooseMinifigsList,
    isPending: isSavingLooseMinifigs,
    looseMinifigsList,
  } = useLooseMinifigsMutations()

  const { mutateAsync, isPending: isSavingMinifigs } = useMutation({
    mutationFn: (data: MinifigsList) => mutateMinifigs(data),
    onSuccess: ({ data }) => setMinifigsQueryData(data),
  })

  const editMinifigsList = useCallback(
    async (newMinifigsList: MinifigsList) => {
      assert(isNotNullOrUndefined(minifigsList))

      if (!isOwner) {
        setMinifigsQueryData(newMinifigsList)
        return
      }

      await mutateAsync(newMinifigsList)
    },
    [isOwner, minifigsList, mutateAsync]
  )

  const saveCascade = useCallback(
    async ({ message, steps }: { message: string; steps: CascadeStep[] }) => {
      const restores: CascadeStep['restore'][] = []
      try {
        for (const { save, restore } of steps) {
          await save()
          restores.push(restore)
        }
      } catch (cause) {
        const restored = await Promise.allSettled(
          restores.map((restore) => restore())
        )
        if (isOwner)
          await Promise.allSettled(
            [queryKeys.minifigs, queryKeys.sets, queryKeys.looseMinifigs].map(
              (queryKey) =>
                queryClient.invalidateQueries({ queryKey: [queryKey] })
            )
          )
        showSnackbar({
          message: restored.some(({ status }) => status === 'rejected')
            ? 'The change was only partly saved, so the saved data was reloaded'
            : message,
          cause,
        })
        throw cause
      }
    },
    [isOwner, showSnackbar]
  )

  const addMinifig = useCallback(
    async (minifig: Minifig) => {
      assert(isNotNullOrUndefined(minifigsList))

      const updatedMinifigsList = [...minifigsList, minifig].sort((a, b) =>
        a.id.localeCompare(b.id)
      )

      if (!isOwner) {
        setMinifigsQueryData(updatedMinifigsList)
        return
      }

      await mutateAsync(updatedMinifigsList).catch((cause: unknown) => {
        showSnackbar({ message: 'Unable to add the minifig', cause })
        throw cause
      })
    },
    [isOwner, minifigsList, mutateAsync, showSnackbar]
  )

  const deleteMinifig = useCallback(
    async (minifigId: Minifig['id']) => {
      assert(isNotNullOrUndefined(minifigsList))

      const updatedMinifigsList = minifigsList.filter(
        ({ id }) => id !== minifigId
      )

      if (!isOwner) {
        setMinifigsQueryData(updatedMinifigsList)
        return
      }

      const steps: CascadeStep[] = []
      if (looseMinifigsList?.some(({ id }) => id === minifigId))
        steps.push({
          save: () =>
            editLooseMinifigsList(
              updateLooseMinifig({
                looseMinifigsList,
                minifigId,
                changes: { quantity: 0 },
              })
            ),
          restore: () => editLooseMinifigsList(looseMinifigsList),
        })
      // The minifigs go last: the delete dialog closes once the minifig leaves them
      steps.push({
        save: () => editMinifigsList(updatedMinifigsList),
        restore: () => editMinifigsList(minifigsList),
      })
      await saveCascade({ message: 'Unable to delete the minifig', steps })
    },
    [
      isOwner,
      minifigsList,
      looseMinifigsList,
      editLooseMinifigsList,
      editMinifigsList,
      saveCascade,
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

      const steps: CascadeStep[] = []
      if (previousMinifig.id !== newMinifig.id) {
        const ids = { previousId: previousMinifig.id, newId: newMinifig.id }
        if (setsList) {
          const renamedSetsList = renameMinifigInSets({ setsList, ...ids })
          if (renamedSetsList !== setsList)
            steps.push({
              save: () => editSetsList(renamedSetsList),
              restore: () => editSetsList(setsList),
            })
        }
        if (looseMinifigsList) {
          const renamedLooseMinifigsList = renameLooseMinifig({
            looseMinifigsList,
            ...ids,
          })
          if (renamedLooseMinifigsList !== looseMinifigsList)
            steps.push({
              save: () => editLooseMinifigsList(renamedLooseMinifigsList),
              restore: () => editLooseMinifigsList(looseMinifigsList),
            })
        }
      }
      // The minifigs go last: the edit dialog closes once the old id leaves them
      steps.push({
        save: () => editMinifigsList(updatedMinifigsList),
        restore: () => editMinifigsList(minifigsList),
      })
      await saveCascade({ message: 'Unable to edit the minifig', steps })
    },
    [
      minifigsList,
      setsList,
      editSetsList,
      looseMinifigsList,
      editLooseMinifigsList,
      editMinifigsList,
      saveCascade,
    ]
  )

  return {
    addMinifig,
    deleteMinifig,
    editMinifig,
    editMinifigsList,
    isPending: isSavingMinifigs || isSavingSets || isSavingLooseMinifigs,
  }
}

export default useMinifigsMutations
