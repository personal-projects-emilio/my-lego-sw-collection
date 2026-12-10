import '@fontsource/roboto/300.css'
import '@fontsource/roboto/400.css'
import '@fontsource/roboto/500.css'
import '@fontsource/roboto/700.css'

import type { Preview } from '@storybook/react-vite'
import { themes } from 'storybook/theming'

import { api, queryClient } from '../src/api'
import DocsCanvas from './DocsCanvas'
import DocsPage from './DocsPage'
import loadStoryRouter from './loadStoryRouter'
import StoryProviders, { type StoryRole } from './StoryProviders'

api.defaults.adapter = async (config) => {
  if (config.method === 'get')
    throw new Error('Storybook makes no network request')
  return { config, data: null, headers: {}, status: 200, statusText: 'OK' }
}

queryClient.setDefaultOptions({
  queries: { retry: false, staleTime: Infinity },
})

export default {
  loaders: [
    async ({ parameters }) => ({
      storyRouter: await loadStoryRouter(parameters.route ?? '/'),
    }),
  ],
  decorators: [
    (Story, { globals, loaded, parameters, viewMode }) => {
      const role: StoryRole = globals.role ?? 'anonymous'
      const route: string = parameters.route ?? '/'
      return (
        <StoryProviders
          key={`${role} ${route}`}
          role={role}
          router={loaded.storyRouter}
        >
          {viewMode === 'docs' ? (
            <DocsCanvas
              height={parameters.docs?.story?.height}
              isMobile={globals.viewport?.value === 'mobile1'}
            >
              <Story />
            </DocsCanvas>
          ) : (
            <Story />
          )}
        </StoryProviders>
      )
    },
  ],
  globalTypes: {
    role: {
      description: 'Who is signed in',
      toolbar: {
        dynamicTitle: true,
        icon: 'user',
        items: [
          { value: 'anonymous', title: 'Logged out' },
          { value: 'otherUser', title: 'Other user' },
          { value: 'owner', title: 'Owner' },
        ],
        title: 'Role',
      },
    },
  },
  initialGlobals: { role: 'anonymous' },
  tags: ['autodocs'],
  parameters: {
    a11y: { context: 'body', test: 'error' },
    docs: { page: DocsPage, theme: themes.dark },
    layout: 'padded',
  },
} satisfies Preview
