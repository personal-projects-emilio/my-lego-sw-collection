import { Button, Typography } from '@mui/material'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, screen, userEvent } from 'storybook/test'

import SideDrawer from './SideDrawer'

const meta = {
  component: SideDrawer,
  parameters: { docs: { story: { height: '480px' } } },
  args: {
    anchor: 'right',
    children: <Typography>Drawer content</Typography>,
    initialWidth: 320,
    footer: 'Reset button',
    isCloseDisabled: false,
    minWidth: 240,
    onClose: fn(),
    storageKey: 'storybookSideDrawerWidth',
    title: 'Columns',
  },
  argTypes: {
    anchor: { control: 'inline-radio', options: ['left', 'right'] },
    children: { table: { disable: true } },
    initialWidth: { control: false },
    storageKey: { control: false },
    footer: {
      control: 'inline-radio',
      options: ['None', 'Reset button'],
      mapping: {
        None: undefined,
        'Reset button': <Button color="error">Reset columns</Button>,
      },
    },
  },
} satisfies Meta<typeof SideDrawer>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ args }) => {
    await userEvent.click(await screen.findByRole('button', { name: 'Close' }))
    await expect(args.onClose).toHaveBeenCalledOnce()
  },
}
