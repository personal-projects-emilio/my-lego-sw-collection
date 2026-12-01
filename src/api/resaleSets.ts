import { skipToken, useMutation, useQuery } from '@tanstack/react-query'
import { useAuth } from 'providers/AuthProvider'
import type { ResaleSet, ResaleSetsList } from 'types/resale'

import { endPoints, queryKeys } from './api.constants'
import { api, queryClient } from './index'

const fillDroppedValues = (resaleSet: ResaleSet): ResaleSet => ({
  ...resaleSet,
  officialPrice: resaleSet.officialPrice ?? null,
  unitSellingPrice: resaleSet.unitSellingPrice ?? null,
  exitDate: resaleSet.exitDate ?? null,
})

const fetchResaleSets = (idToken: string) =>
  api
    .get<ResaleSetsList | null>(endPoints.resaleSets, {
      params: { auth: idToken },
    })
    .then(({ data }) => (data ?? []).map(fillDroppedValues))

const setResaleSetsQueryData = (data: ResaleSetsList) =>
  queryClient.setQueryData([queryKeys.resaleSets], data)

export const useResaleSetsQuery = ({
  isEnabled = true,
}: { isEnabled?: boolean } = {}) => {
  const { idToken, isOwner } = useAuth()
  return useQuery({
    enabled: isEnabled,
    queryKey: [queryKeys.resaleSets],
    queryFn: isOwner && idToken ? () => fetchResaleSets(idToken) : skipToken,
  })
}

export const useResaleSetsMutation = () =>
  useMutation({
    mutationFn: (data: ResaleSetsList) =>
      api.put<ResaleSetsList | null>(endPoints.resaleSets, data),
    onSuccess: (_response, data) => setResaleSetsQueryData(data),
  })
