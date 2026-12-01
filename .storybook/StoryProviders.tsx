import {
  createContext,
  type FC,
  type PropsWithChildren,
  type ReactNode,
  useContext,
  useState,
} from 'react'

import {
  createMemoryHistory,
  createRootRoute,
  createRouter,
  RouterProvider,
} from '@tanstack/react-router'
import { fn } from 'storybook/test'

import {
  mockBricksetIgnoreList,
  mockLooseMinifigsList,
  mockMinifigsList,
  mockResaleSetsList,
  mockSetsList,
  mockTagsList,
  mockTimelineList,
} from '../mocks/mockCollection'
import { mockOtherUserUid, mockOwnerUid } from '../mocks/mockUsers'
import { queryClient } from '../src/api'
import { queryKeys } from '../src/api/api.constants'
import { getFilterQueryKey } from '../src/api/filter'
import { TagsDrawerProvider } from '../src/components/overlays/TagsDrawer'
import {
  QueryClientProvider,
  SnackbarProvider,
  ThemeProvider,
} from '../src/providers'
import { AuthContext } from '../src/providers/AuthProvider/AuthProvider.constants'
import type { ColumnLayoutId } from '../src/types/columnLayout'

export type StoryRole = 'anonymous' | 'otherUser' | 'owner'

const mapRolesToUserIds = {
  anonymous: undefined,
  otherUser: mockOtherUserUid,
  owner: mockOwnerUid,
} satisfies Record<StoryRole, string | undefined>

const columnLayoutIds = [
  'sets',
  'minifigs',
  'looseMinifigs',
  'resaleSets',
] satisfies ColumnLayoutId[]

const StoryContext = createContext<ReactNode>(null)

const StoryOutlet: FC = () => useContext(StoryContext)

const fillQueryCache = ({ userId }: { userId?: string }) => {
  queryClient.clear()
  queryClient.setQueryData([queryKeys.sets], mockSetsList)
  queryClient.setQueryData([queryKeys.minifigs], mockMinifigsList)
  queryClient.setQueryData([queryKeys.looseMinifigs], mockLooseMinifigsList)
  queryClient.setQueryData([queryKeys.tags], mockTagsList)
  queryClient.setQueryData([queryKeys.timeline], mockTimelineList)
  if (userId) {
    queryClient.setQueryData(getFilterQueryKey(userId), null)
    columnLayoutIds.forEach((columnLayoutId) =>
      queryClient.setQueryData(
        [queryKeys.columnLayout, userId, columnLayoutId],
        null
      )
    )
  }
  if (userId !== mockOwnerUid) return
  queryClient.setQueryData([queryKeys.resaleSets], mockResaleSetsList)
  queryClient.setQueryData(
    [queryKeys.bricksetIgnoreList],
    mockBricksetIgnoreList
  )
}

type StoryProvidersProps = PropsWithChildren<{
  role: StoryRole
  route: string
}>

const StoryProviders: FC<StoryProvidersProps> = ({ children, role, route }) => {
  const userId = mapRolesToUserIds[role]
  const [router] = useState(() => {
    fillQueryCache({ userId })
    return createRouter({
      history: createMemoryHistory({ initialEntries: [route] }),
      routeTree: createRootRoute({ component: StoryOutlet }),
    })
  })

  return (
    <ThemeProvider>
      <SnackbarProvider>
        <QueryClientProvider>
          <AuthContext.Provider
            value={{
              idToken: userId && 'mock-id-token',
              isOwner: role === 'owner',
              userId,
              login: fn(),
              logout: fn(),
              isLoading: false,
            }}
          >
            <TagsDrawerProvider>
              <StoryContext.Provider value={children}>
                <RouterProvider router={router} />
              </StoryContext.Provider>
            </TagsDrawerProvider>
          </AuthContext.Provider>
        </QueryClientProvider>
      </SnackbarProvider>
    </ThemeProvider>
  )
}

export default StoryProviders
