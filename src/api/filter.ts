import { skipToken, useQuery } from '@tanstack/react-query'
import { filterSearchSchema } from 'constants/routes'
import isEqual from 'lodash/isEqual'
import { useAuth } from 'providers/AuthProvider'
import type { FilterSearch } from 'types/itemsFilter'
import { hasFilterSearch } from 'utils/itemsFilter'

import { getFilterEndPoint, queryKeys } from './api.constants'
import { api, queryClient } from './index'

type FilterTarget = { idToken: string; userId: string }

export const getFilterQueryKey = (userId?: string) => [queryKeys.filter, userId]

const fetchFilter = ({ idToken, userId }: FilterTarget) =>
  api
    .get<FilterSearch | null>(getFilterEndPoint(userId), {
      params: { auth: idToken },
    })
    .then(({ data }) => (data ? filterSearchSchema.parse(data) : null))

export const useFilterQuery = () => {
  const { idToken, userId } = useAuth()
  return useQuery({
    queryKey: getFilterQueryKey(userId),
    queryFn:
      userId && idToken ? () => fetchFilter({ idToken, userId }) : skipToken,
    staleTime: Infinity,
  })
}

export const saveFilter = async ({
  filter,
  idToken,
  userId,
}: FilterTarget & { filter: FilterSearch }) => {
  const config = { params: { auth: idToken } }
  const queryKey = getFilterQueryKey(userId)
  const previous = queryClient.getQueryData<FilterSearch | null>(queryKey)
  const saved = hasFilterSearch(filter) ? filter : null
  queryClient.setQueryData(queryKey, saved)
  try {
    if (saved) await api.put(getFilterEndPoint(userId), filter, config)
    else await api.delete(getFilterEndPoint(userId), config)
  } catch (saveFailure) {
    if (isEqual(queryClient.getQueryData(queryKey), saved))
      queryClient.setQueryData(queryKey, previous)
    throw saveFailure
  }
}
