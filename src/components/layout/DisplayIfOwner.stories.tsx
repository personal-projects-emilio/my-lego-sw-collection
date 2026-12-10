import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'

import DisplayIfOwner from './DisplayIfOwner'

const ownerContent = 'Only the owner sees this'

const meta = {
  component: DisplayIfOwner,
  args: { children: ownerContent },
  argTypes: { children: { control: 'text' } },
} satisfies Meta<typeof DisplayIfOwner>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  globals: { role: 'owner' },
  play: async ({ canvas }) => {
    await expect(canvas.getByText(ownerContent)).toBeVisible()
  },
}

export const OtherUser: Story = {
  globals: { role: 'otherUser' },
  tags: ['!autodocs', '!dev'],
  play: async ({ canvas }) => {
    await expect(canvas.queryByText(ownerContent)).not.toBeInTheDocument()
  },
}

export const LoggedOut: Story = {
  globals: { role: 'anonymous' },
  tags: ['!autodocs', '!dev'],
  play: async ({ canvas }) => {
    await expect(canvas.queryByText(ownerContent)).not.toBeInTheDocument()
  },
}
