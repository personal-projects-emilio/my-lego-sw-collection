import { type ComponentProps, useState } from 'react'
import { MdDelete, MdPushPin } from 'react-icons/md'

import { Button } from '@mui/material'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'

import Menu from './Menu'
import type { MenuItemDefinition } from './menu.types'

const MenuExample = ({ onClose, ...props }: ComponentProps<typeof Menu>) => {
  const [anchor, setAnchor] = useState<HTMLElement>()
  return (
    <>
      <Button
        aria-expanded={!!anchor}
        aria-haspopup="menu"
        onClick={(event) => setAnchor(event.currentTarget)}
        variant="outlined"
      >
        Open menu
      </Button>
      <Menu
        {...props}
        anchor={anchor}
        onClose={() => {
          setAnchor(undefined)
          onClose()
        }}
      />
    </>
  )
}

const meta = {
  component: Menu,
  parameters: { docs: { story: { height: '400px', inline: false } } },
  render: (args) => <MenuExample {...args} />,
  argTypes: { anchor: { control: false }, items: { control: false } },
  args: {
    onClose: fn(),
    items: [
      {
        kind: 'submenu',
        key: 'sort',
        label: 'Submenu with shortcut',
        shortcut: 'Click',
        items: [
          {
            kind: 'radio',
            key: 'asc',
            label: 'Radio checked',
            checked: true,
            onClick: fn(),
          },
          {
            kind: 'radio',
            key: 'desc',
            label: 'Radio unchecked',
            checked: false,
            onClick: fn(),
          },
        ],
      },
      {
        kind: 'action',
        key: 'clear',
        label: 'Disabled action',
        disabled: true,
        onClick: fn(),
      },
      {
        kind: 'action',
        key: 'standard',
        label: 'Standard action',
        onClick: fn(),
      },
      { kind: 'divider', key: 'divider' },
      {
        kind: 'action',
        key: 'pin',
        label: 'Action with icon',
        icon: <MdPushPin />,
        onClick: fn(),
      },
      {
        kind: 'switch',
        key: 'total',
        label: 'Switch',
        checked: true,
        onClick: fn(),
      },
      { kind: 'link', key: 'sets', label: 'Link', to: '/sets' },
      {
        kind: 'action',
        key: 'reset',
        label: 'Destructive action',
        icon: <MdDelete />,
        destructive: true,
        onClick: fn(),
      },
    ],
  },
} satisfies Meta<typeof Menu>

export default meta

type Story = StoryObj<typeof meta>

const getOnClick = ({
  items,
  key,
}: {
  items: MenuItemDefinition[]
  key: string
}) => {
  const item = items
    .flatMap((entry) =>
      entry.kind === 'submenu' ? [entry, ...entry.items] : [entry]
    )
    .find((entry) => entry.key === key)
  if (!item || !('onClick' in item)) throw new Error(`No onClick for ${key}`)
  return item.onClick
}

const assertMenuClosed = () =>
  waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument())

export const Default: Story = {
  play: async ({ args, canvas, step }) => {
    const openMenu = async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Open menu' }))
      const menu = await screen.findByRole('menu')
      await waitFor(() => expect(menu).toBeVisible())
      return within(menu)
    }

    await step('An action calls its onClick and closes the menu', async () => {
      const menu = await openMenu()
      await userEvent.click(
        menu.getByRole('menuitem', { name: 'Standard action' })
      )
      await expect(
        getOnClick({ items: args.items, key: 'standard' })
      ).toHaveBeenCalledOnce()
      await assertMenuClosed()
    })

    await step('A disabled action is marked disabled', async () => {
      const menu = await openMenu()
      await expect(
        menu.getByRole('menuitem', { name: 'Disabled action' })
      ).toHaveAttribute('aria-disabled', 'true')
    })

    await step(
      'A switch calls its onClick and keeps the menu open',
      async () => {
        const menu = within(screen.getByRole('menu'))
        const toggle = menu.getByRole('menuitemcheckbox', { name: 'Switch' })
        await expect(toggle).toHaveAttribute('aria-checked', 'true')
        await userEvent.click(toggle)
        await expect(
          getOnClick({ items: args.items, key: 'total' })
        ).toHaveBeenCalledOnce()
        await expect(screen.getByRole('menu')).toBeVisible()
      }
    )

    await step('Clicking the switch itself reaches the item', async () => {
      const toggle = within(screen.getByRole('menu')).getByRole(
        'menuitemcheckbox',
        { name: 'Switch' }
      )
      const switchBounds = toggle
        .querySelector('.MuiSwitch-root')
        ?.getBoundingClientRect()
      if (!switchBounds) throw new Error('No switch in the item')
      const target = document.elementFromPoint(
        switchBounds.x + switchBounds.width / 2,
        switchBounds.y + switchBounds.height / 2
      )
      if (!(target instanceof HTMLElement)) throw new Error('Nothing to click')
      await expect(toggle).toContainElement(target)
      await expect(target).not.toBeInstanceOf(HTMLInputElement)
      await userEvent.click(target)
      await expect(
        getOnClick({ items: args.items, key: 'total' })
      ).toHaveBeenCalledTimes(2)
    })

    await step('The menu stays open after a switch', async () => {
      await expect(screen.getByRole('menu')).toBeVisible()
    })

    await step('A link points to its route', async () => {
      const menu = within(screen.getByRole('menu'))
      await expect(
        menu.getByRole('menuitem', { name: 'Link' })
      ).toHaveAttribute('href', '/sets')
    })

    await step('A submenu opens on hover', async () => {
      const menu = within(screen.getByRole('menu'))
      await userEvent.hover(
        menu.getByRole('menuitem', { name: /Submenu with shortcut/ })
      )
      await expect(
        await screen.findByRole('menuitemradio', { name: 'Radio checked' })
      ).toHaveAttribute('aria-checked', 'true')
    })

    await step('A radio calls its onClick and closes the menu', async () => {
      await userEvent.click(
        screen.getByRole('menuitemradio', { name: 'Radio unchecked' })
      )
      await expect(
        getOnClick({ items: args.items, key: 'desc' })
      ).toHaveBeenCalledOnce()
      await assertMenuClosed()
    })

    await step(
      'ArrowRight opens a submenu and ArrowLeft closes it',
      async () => {
        const menu = await openMenu()
        const submenuItem = menu.getByRole('menuitem', {
          name: /Submenu with shortcut/,
        })
        submenuItem.focus()
        await userEvent.keyboard('{ArrowRight}')
        const radio = await screen.findByRole('menuitemradio', {
          name: 'Radio checked',
        })
        await waitFor(() => expect(radio).toHaveFocus())
        await userEvent.keyboard('{ArrowLeft}')
        await waitFor(() => expect(submenuItem).toHaveFocus())
        await waitFor(() =>
          expect(screen.queryByRole('menuitemradio')).not.toBeInTheDocument()
        )
      }
    )

    await step(
      'Escape or ArrowLeft closes a hovered submenu, whatever had focus',
      async () => {
        const menu = within(screen.getByRole('menu'))
        const submenuItem = menu.getByRole('menuitem', {
          name: /Submenu with shortcut/,
        })
        const standardAction = menu.getByRole('menuitem', {
          name: 'Standard action',
        })
        for (const key of ['{Escape}', '{ArrowLeft}']) {
          await userEvent.hover(standardAction)
          standardAction.focus()
          await userEvent.hover(submenuItem)
          await screen.findByRole('menuitemradio', { name: 'Radio checked' })
          await userEvent.keyboard(key)
          await waitFor(() =>
            expect(screen.queryByRole('menuitemradio')).not.toBeInTheDocument()
          )
          await expect(submenuItem).toHaveFocus()
        }
      }
    )

    await step('Escape closes a clicked submenu, then the menu', async () => {
      const submenuItem = within(screen.getByRole('menu')).getByRole(
        'menuitem',
        { name: /Submenu with shortcut/ }
      )
      await userEvent.click(submenuItem)
      await screen.findByRole('menuitemradio', { name: 'Radio checked' })
      await userEvent.keyboard('{Escape}')
      await waitFor(() =>
        expect(screen.queryByRole('menuitemradio')).not.toBeInTheDocument()
      )
      await expect(submenuItem).toHaveFocus()
      await userEvent.keyboard('{Escape}')
      await assertMenuClosed()
    })

    await step(
      'Arrowing off a hovered submenu closes it, then Escape closes the menu',
      async () => {
        const menu = await openMenu()
        await userEvent.hover(
          menu.getByRole('menuitem', { name: /Submenu with shortcut/ })
        )
        await screen.findByRole('menuitemradio', { name: 'Radio checked' })
        await userEvent.keyboard('{ArrowDown}')
        await waitFor(() =>
          expect(screen.queryByRole('menuitemradio')).not.toBeInTheDocument()
        )
        await userEvent.keyboard('{Escape}')
        await assertMenuClosed()
      }
    )

    await step('Typing in a submenu keeps the focus in it', async () => {
      const menu = await openMenu()
      menu.getByRole('menuitem', { name: /Submenu with shortcut/ }).focus()
      await userEvent.keyboard('{ArrowRight}')
      const radio = await screen.findByRole('menuitemradio', {
        name: 'Radio checked',
      })
      await waitFor(() => expect(radio).toHaveFocus())
      await userEvent.keyboard('s')
      await expect(radio).toHaveFocus()
      await userEvent.keyboard('{Escape}')
      await waitFor(() =>
        expect(screen.queryByRole('menuitemradio')).not.toBeInTheDocument()
      )
      await userEvent.keyboard('{Escape}')
      await assertMenuClosed()
    })

    await openMenu()
  },
}
