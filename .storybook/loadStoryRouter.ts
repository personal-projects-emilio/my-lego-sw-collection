import {
  createMemoryHistory,
  createRootRoute,
  createRouter,
} from '@tanstack/react-router'

import StoryOutlet from './StoryOutlet'

const loadStoryRouter = async (route: string) => {
  const router = createRouter({
    history: createMemoryHistory({ initialEntries: [route] }),
    routeTree: createRootRoute({ component: StoryOutlet }),
  })
  await router.load()
  return router
}

export default loadStoryRouter
