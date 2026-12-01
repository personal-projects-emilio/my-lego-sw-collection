import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, screen, userEvent } from 'storybook/test'

import ConfirmDialog from './ConfirmDialog'

const meta = {
  component: ConfirmDialog,
  parameters: { docs: { story: { height: '400px' } } },
  args: {
    open: true,
    title: 'Reset columns?',
    message: 'The default column layout replaces your saved one.',
    confirmLabel: 'Reset',
    isPending: false,
    onConfirm: fn(),
    onClose: fn(),
  },
} satisfies Meta<typeof ConfirmDialog>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ args }) => {
    await userEvent.click(await screen.findByRole('button', { name: 'Reset' }))
    await expect(args.onConfirm).toHaveBeenCalledOnce()
    await userEvent.click(screen.getByRole('button', { name: 'Cancel' }))
    await expect(args.onClose).toHaveBeenCalledOnce()
  },
}
