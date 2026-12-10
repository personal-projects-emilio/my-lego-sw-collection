import type { Meta, StoryObj } from '@storybook/react-vite'
import type { Canvas } from 'storybook/internal/types'
import { expect, screen, userEvent, waitFor, within } from 'storybook/test'

import Header from './Header'

const meta = {
  component: Header,
  parameters: { layout: 'fullscreen', route: '/minifigs' },
} satisfies Meta<typeof Header>

export default meta

type Story = StoryObj<typeof meta>

const publicTabs = [
  ['Minifigs', '/minifigs'],
  ['Sets', '/sets'],
  ['Timeline', '/timeline'],
]

const ownerTabs = [
  ['Loose minifigs', '/loose-minifigs'],
  ['Resale sets', '/resale-sets'],
]

const findTabList = async (canvas: Canvas) =>
  within(
    await canvas.findByRole('tablist', {
      name: 'Application tab navigation',
    })
  )

export const Default: Story = {
  play: async ({ canvas, step }) => {
    const tabs = await findTabList(canvas)

    await step('Each public tab links to its page', async () => {
      for (const [name, href] of publicTabs)
        await expect(tabs.getByRole('tab', { name })).toHaveAttribute(
          'href',
          href
        )
    })

    await step('Logged out shows Login and no private tabs', async () => {
      await expect(tabs.getByRole('tab', { name: 'Login' })).toHaveAttribute(
        'href',
        '/auth'
      )
      for (const [name] of ownerTabs)
        await expect(tabs.queryByRole('tab', { name })).not.toBeInTheDocument()
    })
  },
}

export const Owner: Story = {
  globals: { role: 'owner' },
  tags: ['!autodocs', '!dev'],
  play: async ({ canvas }) => {
    const tabs = await findTabList(canvas)
    for (const [name, href] of ownerTabs)
      await expect(tabs.getByRole('tab', { name })).toHaveAttribute(
        'href',
        href
      )
    await expect(tabs.getByRole('tab', { name: 'Logout' })).toBeVisible()
    await expect(
      tabs.queryByRole('tab', { name: 'Login' })
    ).not.toBeInTheDocument()
  },
}

export const OtherUser: Story = {
  globals: { role: 'otherUser' },
  tags: ['!autodocs', '!dev'],
  play: async ({ canvas }) => {
    const tabs = await findTabList(canvas)
    await expect(tabs.getByRole('tab', { name: 'Logout' })).toBeVisible()
    for (const [name] of ownerTabs)
      await expect(tabs.queryByRole('tab', { name })).not.toBeInTheDocument()
  },
}

const openBurgerMenu = async (canvas: Canvas) => {
  await userEvent.click(
    canvas.getByRole('button', { name: 'Application burger menu' })
  )
  const menu = await screen.findByRole('menu')
  await waitFor(() => expect(menu).toBeVisible())
  return within(menu)
}

export const SmallScreen: Story = {
  globals: { viewport: { value: 'mobile1' } },
  parameters: { docs: { story: { autoplay: true, height: '360px' } } },
  tags: ['!autodocs', '!dev'],
  play: async ({ canvas }) => {
    const menu = await openBurgerMenu(canvas)
    for (const [name, href] of publicTabs)
      await expect(menu.getByRole('menuitem', { name })).toHaveAttribute(
        'href',
        href
      )
  },
}

export const SmallScreenLoggedOut: Story = {
  globals: { role: 'anonymous', viewport: { value: 'mobile1' } },
  tags: ['!autodocs', '!dev'],
  play: async ({ canvas }) => {
    const menu = await openBurgerMenu(canvas)
    await expect(menu.getByRole('menuitem', { name: 'Login' })).toHaveAttribute(
      'href',
      '/auth'
    )
    for (const [name] of ownerTabs)
      await expect(
        menu.queryByRole('menuitem', { name })
      ).not.toBeInTheDocument()
  },
}

export const SmallScreenOwner: Story = {
  globals: { role: 'owner', viewport: { value: 'mobile1' } },
  tags: ['!autodocs', '!dev'],
  play: async ({ canvas }) => {
    const menu = await openBurgerMenu(canvas)
    for (const [name, href] of ownerTabs)
      await expect(menu.getByRole('menuitem', { name })).toHaveAttribute(
        'href',
        href
      )
    await expect(menu.getByRole('menuitem', { name: 'Logout' })).toBeVisible()
  },
}

export const SmallScreenOtherUser: Story = {
  globals: { role: 'otherUser', viewport: { value: 'mobile1' } },
  tags: ['!autodocs', '!dev'],
  play: async ({ canvas }) => {
    const menu = await openBurgerMenu(canvas)
    await expect(menu.getByRole('menuitem', { name: 'Logout' })).toBeVisible()
    await expect(
      menu.queryByRole('menuitem', { name: 'Login' })
    ).not.toBeInTheDocument()
    for (const [name] of ownerTabs)
      await expect(
        menu.queryByRole('menuitem', { name })
      ).not.toBeInTheDocument()
  },
}
