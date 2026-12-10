import type { Meta, StoryObj } from '@storybook/react-vite'
import { mockTagsList } from 'mocks/mockCollection'
import { expect, within } from 'storybook/test'
import { buildTree } from 'utils/tree'

import TreeView from './TreeView'

const meta = {
  component: TreeView,
  args: {
    ids: ['luke-skywalker', 'darth-vader', 'starfighter'],
    tree: buildTree({ nodes: mockTagsList }),
  },
  argTypes: {
    notes: {
      control: 'inline-radio',
      options: ['None', 'With notes'],
      mapping: {
        None: undefined,
        'With notes': {
          'darth-vader': 'from 99002-2',
          starfighter: 'inherited',
        },
      },
    },
    tree: { table: { disable: true } },
  },
} satisfies Meta<typeof TreeView>

export default meta

type Story = StoryObj<typeof meta>

const getItem = ({
  container,
  name,
}: {
  container: HTMLElement
  name: string
}) => {
  const item = within(container).getByText(name).closest('li')
  if (!item) throw new Error(`No item named ${name}`)
  return item
}

export const Default: Story = {
  play: async ({ canvas, canvasElement, step }) => {
    await step('Roots come in vocabulary order', async () => {
      const [tree] = canvas.getAllByRole('list')
      const roots = [...tree.children].map(
        (root) => root.firstChild?.textContent
      )
      await expect(roots).toEqual(['Characters', 'Vehicles'])
    })

    await step('Each tag sits under its parents', async () => {
      const characters = getItem({
        container: canvasElement,
        name: 'Characters',
      })
      const jedi = getItem({ container: characters, name: 'Jedi' })
      await expect(within(jedi).getByText('Luke Skywalker')).toBeVisible()
      await expect(
        within(characters).queryByText('Starfighter')
      ).not.toBeInTheDocument()
    })
  },
}
