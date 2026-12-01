import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'

import TagsDrawer from './TagsDrawer'

const meta = {
  component: TagsDrawer,
  parameters: { docs: { story: { height: '600px' } } },
  args: { onClose: fn() },
} satisfies Meta<typeof TagsDrawer>

export default meta

type Story = StoryObj<typeof meta>

const fillLabel = async (label: string) => {
  const input = await screen.findByRole('textbox', { name: 'Tag label' })
  await userEvent.clear(input)
  await userEvent.type(input, `${label}{Enter}`)
}

const pickAction = async ({ tag, action }: { tag: string; action: string }) => {
  await userEvent.click(
    screen.getByRole('button', { name: `Actions for ${tag}` })
  )
  await userEvent.click(await screen.findByRole('menuitem', { name: action }))
}

const moveHandleRight = async (handle: HTMLElement) => {
  const { left, top, width, height } = handle.getBoundingClientRect()
  const clientX = left + width / 2
  const clientY = top + height / 2
  await userEvent.pointer([
    { keys: '[MouseLeft>]', target: handle, coords: { clientX, clientY } },
    { target: handle, coords: { clientX: clientX + 8, clientY } },
    { target: handle, coords: { clientX: clientX + 32, clientY } },
    { keys: '[/MouseLeft]', target: handle },
  ])
}

export const Default: Story = {
  play: async ({ step }) => {
    const drawer = within(await screen.findByRole('dialog', { name: /Tags/ }))
    const assertLastEdit = (text: string) =>
      waitFor(() => expect(drawer.getByText(text)).toBeVisible())

    await step('Add a root tag', async () => {
      await userEvent.click(drawer.getByRole('button', { name: 'Add root' }))
      await fillLabel('Mock Droids')
      await assertLastEdit('Added Mock Droids')
    })

    await step('Rename it from its menu', async () => {
      await pickAction({ tag: 'Mock Droids', action: 'Rename' })
      await fillLabel('Mock Ships')
      await assertLastEdit('Renamed Mock Droids to Mock Ships')
    })

    await step('Undo the rename', async () => {
      await userEvent.click(drawer.getByRole('button', { name: 'Undo' }))
      await assertLastEdit('Added Mock Droids')
      await expect(drawer.queryByText('Mock Ships')).not.toBeInTheDocument()
    })

    await step('Add a tag inside another', async () => {
      await userEvent.click(
        drawer.getByRole('button', { name: 'Add a tag inside Vehicles' })
      )
      await fillLabel('Mock Speeder')
      await assertLastEdit('Added Mock Speeder')
      await expect(drawer.getByText('Mock Speeder')).toBeVisible()
    })

    await step('Delete it after confirming', async () => {
      await pickAction({ tag: 'Mock Speeder', action: 'Delete' })
      const dialog = within(
        await screen.findByRole('dialog', { name: /delete Mock Speeder/ })
      )
      await userEvent.click(dialog.getByRole('button', { name: 'Delete' }))
      await assertLastEdit('Deleted Mock Speeder')
      await expect(drawer.queryByText('Mock Speeder')).not.toBeInTheDocument()
    })

    await step(
      'Drag a tag to the right to move it inside the one above',
      async () => {
        await moveHandleRight(
          drawer.getByRole('button', { name: 'Move Exclusive' })
        )
        await assertLastEdit('Moved Exclusive into Characters')
      }
    )
  },
}
