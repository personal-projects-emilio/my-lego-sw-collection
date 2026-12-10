import type { Meta, StoryObj } from '@storybook/react-vite'
import { useCollection } from 'hooks'
import { mockRemovedFilterSearch } from 'mocks/mockCollection'
import { useMinifigsFilterConfig } from 'pages/Minifigs/hooks'
import { expect, screen, userEvent, waitFor, within } from 'storybook/test'

import ItemsFilterBar from './ItemsFilterBar'
import useItemsFilter from './useItemsFilter'

const MinifigsFilterBar = () => {
  const { minifigsList } = useCollection()
  const config = useMinifigsFilterConfig()
  const { barProps } = useItemsFilter({ config, items: minifigsList })
  return <ItemsFilterBar {...barProps} />
}

const meta = {
  component: MinifigsFilterBar,
  parameters: { docs: { story: { height: '360px', inline: false } } },
} satisfies Meta<typeof MinifigsFilterBar>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvas, step }) => {
    const filtersButton = canvas.getByRole('button', { name: 'Filters' })
    let value = ''

    await step('The Filters button opens the drawer', async () => {
      await userEvent.click(filtersButton)
      await expect(filtersButton).toHaveAttribute('aria-expanded', 'true')
    })

    await step('Picking a value in the drawer adds a chip', async () => {
      const drawer = within(await screen.findByRole('dialog'))
      await userEvent.click(drawer.getByRole('combobox', { name: 'Character' }))
      const [option] = await screen.findAllByRole('option')
      value = option.textContent ?? ''
      await userEvent.click(option)
      await userEvent.keyboard('{Escape}')
      await userEvent.click(drawer.getByRole('button', { name: 'Close' }))
      await waitFor(() =>
        expect(
          canvas.getByRole('button', { name: `Character ${value}` })
        ).toBeVisible()
      )
      await expect(filtersButton).toHaveTextContent('Filters (1)')
    })

    await step('A chip can be turned off and on', async () => {
      const toggle = canvas.getByRole('button', {
        name: 'Apply Character filter',
      })
      await userEvent.click(toggle)
      await expect(toggle).toHaveAttribute('aria-pressed', 'false')
      await userEvent.click(toggle)
      await expect(toggle).toHaveAttribute('aria-pressed', 'true')
    })

    await step('Clicking a chip opens its editor', async () => {
      const chip = canvas.getByRole('button', { name: `Character ${value}` })
      await userEvent.click(chip)
      await expect(chip).toHaveAttribute('aria-expanded', 'true')
      await waitFor(() => expect(screen.getByRole('dialog')).toBeVisible())
      await userEvent.keyboard('{Escape}')
      await waitFor(() =>
        expect(chip).toHaveAttribute('aria-expanded', 'false')
      )
    })

    await step('Clear all removes every chip', async () => {
      await userEvent.click(
        canvas.getByRole('button', { name: 'Clear all filters' })
      )
      await expect(filtersButton).toHaveTextContent(/^Filters$/)
      await expect(
        canvas.queryByRole('button', { name: 'Apply Character filter' })
      ).not.toBeInTheDocument()
    })
  },
}

export const RemovedValues: Story = {
  tags: ['!autodocs', '!dev'],
  parameters: { route: mockRemovedFilterSearch },
  play: async () => {
    const notice = await screen.findByText(
      /no longer exist: .*sw9999zz.*gone-tag/
    )
    await waitFor(() => expect(notice).toBeVisible())
  },
}
