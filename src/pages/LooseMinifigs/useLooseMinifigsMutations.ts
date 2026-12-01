import { useCallback } from 'react'

import { useMutation } from '@tanstack/react-query'
import {
  mutateLooseMinifigs,
  setLooseMinifigsQueryData,
  useLooseMinifigsQuery,
} from 'api/looseMinifigs'
import { useAuth } from 'providers/AuthProvider'
import { useSnackbar } from 'providers/SnackbarProvider'
import type { LooseMinifig, LooseMinifigsList, Minifig } from 'types/minifigs'
import { updateLooseMinifig } from 'utils/lego'
import { assert, isNotNullOrUndefined } from 'utils/typescript'

const useLooseMinifigsMutations = () => {
  const { data: looseMinifigsList } = useLooseMinifigsQuery()
  const { isOwner } = useAuth()
  const showSnackbar = useSnackbar()

  const { mutateAsync, isPending } = useMutation({
    mutationFn: (data: LooseMinifigsList) => mutateLooseMinifigs(data),
    onSuccess: (_response, data) => setLooseMinifigsQueryData(data),
  })

  const editLooseMinifigsList = useCallback(
    async (newLooseMinifigsList: LooseMinifigsList) => {
      assert(isNotNullOrUndefined(looseMinifigsList))

      setLooseMinifigsQueryData(newLooseMinifigsList)
      if (!isOwner) return

      await mutateAsync(newLooseMinifigsList, {
        onError: () => setLooseMinifigsQueryData(looseMinifigsList),
      })
    },
    [isOwner, looseMinifigsList, mutateAsync]
  )

  const editLooseMinifig = useCallback(
    async (minifigId: Minifig['id'], changes: Partial<LooseMinifig>) => {
      assert(isNotNullOrUndefined(looseMinifigsList))
      await editLooseMinifigsList(
        updateLooseMinifig({ looseMinifigsList, minifigId, changes })
      ).catch((cause: unknown) => {
        showSnackbar({ message: 'Unable to edit the loose minifig', cause })
        throw cause
      })
    },
    [editLooseMinifigsList, looseMinifigsList, showSnackbar]
  )

  return {
    editLooseMinifig,
    editLooseMinifigsList,
    isPending,
    looseMinifigsList,
  }
}

export default useLooseMinifigsMutations
