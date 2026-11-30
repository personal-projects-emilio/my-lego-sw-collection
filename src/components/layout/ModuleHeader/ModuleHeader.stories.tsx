import { Typography } from '@mui/material'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'

import ModuleHeader from './ModuleHeader'

const meta = {
  component: ModuleHeader,
  argTypes: { children: { control: false } },
  args: {
    addLabel: 'Add set',
    addTo: '/sets/add',
    children: <Typography>Children</Typography>,
  },
} satisfies Meta<typeof ModuleHeader>

export default meta

type Story = StoryObj<typeof meta>

const importName = 'Import Brickset CSV'

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: 'Add set' })).toHaveAttribute(
      'href',
      '/sets/add'
    )
    await expect(
      canvas.queryByRole('button', { name: importName })
    ).not.toBeInTheDocument()
  },
}

export const Owner: Story = {
  globals: { role: 'owner' },
  tags: ['!autodocs', '!dev'],
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: 'Add set' })).toBeVisible()
    await expect(canvas.getByRole('button', { name: importName })).toBeVisible()
  },
}

export const OtherUser: Story = {
  globals: { role: 'otherUser' },
  tags: ['!autodocs', '!dev', '!test'],
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: 'Add set' })).toBeVisible()
    await expect(
      canvas.queryByRole('button', { name: importName })
    ).not.toBeInTheDocument()
  },
}
