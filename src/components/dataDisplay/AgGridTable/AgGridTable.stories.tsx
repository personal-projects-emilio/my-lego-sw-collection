import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  ItemsFilterBar,
  useItemsFilter,
} from 'components/inputs/ItemsFilterBar'
import ModuleHeader from 'components/layout/ModuleHeader'
import { useCollection } from 'hooks'
import { useSetsColDefs } from 'pages/Sets/hooks'
import { defaultSetsColumnDefs } from 'pages/Sets/Sets.constants'
import { setsFilterConfig } from 'pages/Sets/setsFilterConfig'
import { expect, screen, userEvent, waitFor, within } from 'storybook/test'

import { AgGridTable } from './table'

const SetsGrid = () => {
  const { setsList } = useCollection()
  const setsColumnDefs = useSetsColDefs()
  const itemsFilter = useItemsFilter({
    config: setsFilterConfig,
    items: setsList,
  })
  return (
    <>
      <ModuleHeader addLabel="Add set" addTo="/sets/add">
        <ItemsFilterBar {...itemsFilter.barProps} />
      </ModuleHeader>
      <AgGridTable
        columnLayoutId="sets"
        label="Sets"
        columnDefs={setsColumnDefs}
        defaultColDef={defaultSetsColumnDefs}
        {...itemsFilter.gridProps}
        rowData={setsList}
      />
    </>
  )
}

const meta = {
  component: SetsGrid,
  parameters: {
    docs: { story: { height: '600px' } },
    layout: 'fullscreen',
  },
} satisfies Meta<typeof SetsGrid>

export default meta

type Story = StoryObj<typeof meta>

const getColumnMenu = (name: string) =>
  screen.queryByRole('button', { name: `${name} column menu` })

export const Default: Story = {
  play: async ({ canvas, step }) => {
    await step('The Columns tab opens the drawer', async () => {
      await userEvent.click(
        await canvas.findByRole('button', { name: 'Columns' })
      )
      await expect(
        await screen.findByRole('checkbox', { name: 'Show all columns' })
      ).toBeChecked()
    })

    const getCheckbox = (name: string) => screen.getByRole('checkbox', { name })

    await step('Unchecking a column hides it', async () => {
      await userEvent.click(getCheckbox('Subtheme'))
      await waitFor(() =>
        expect(getColumnMenu('Subtheme')).not.toBeInTheDocument()
      )
      await expect(getCheckbox('Show all columns')).toHaveAttribute(
        'data-indeterminate',
        'true'
      )
    })

    await step('Search narrows the list', async () => {
      const search = screen.getByRole('textbox', { name: 'Search columns' })
      await userEvent.type(search, 'tag')
      await expect(getCheckbox('Tags')).toBeInTheDocument()
      await expect(
        screen.queryByRole('checkbox', { name: 'Name' })
      ).not.toBeInTheDocument()
      await userEvent.click(
        screen.getByRole('button', { name: 'Clear search columns' })
      )
    })

    await step('Show all brings every column back', async () => {
      await userEvent.click(getCheckbox('Show all columns'))
      await waitFor(() => expect(getColumnMenu('Subtheme')).toBeVisible())
    })

    await step(
      'Reset columns asks first, then restores the layout',
      async () => {
        await userEvent.click(getCheckbox('Name'))
        await waitFor(() =>
          expect(getColumnMenu('Name')).not.toBeInTheDocument()
        )
        await userEvent.click(
          screen.getByRole('button', { name: 'Reset columns' })
        )
        const dialog = within(await screen.findByRole('dialog'))
        await userEvent.click(dialog.getByRole('button', { name: 'Reset' }))
        await waitFor(() => expect(getColumnMenu('Name')).toBeVisible())
      }
    )
  },
}

const getTotalCell = ({
  container,
  colId,
}: {
  container: HTMLElement
  colId: string
}) => container.querySelector(`.ag-row-pinned [col-id="${colId}"]`)

export const TotalRow: Story = {
  play: async ({ canvas, canvasElement, step }) => {
    const getTotal = (colId: string) =>
      getTotalCell({ container: canvasElement, colId })?.textContent?.replace(
        /\s/g,
        ' '
      )

    await step('The total row sums every row', async () => {
      await waitFor(() =>
        expect(getTotal('content.partsQuantity')).toBe('1 674')
      )
      await expect(getTotal('id')).toBe('6')
    })

    await step('It follows the filter', async () => {
      await userEvent.type(
        canvas.getByRole('textbox', { name: 'Search' }),
        'X-wing'
      )
      await waitFor(() => expect(getTotal('content.partsQuantity')).toBe('474'))
      await expect(getTotal('id')).toBe('1')
      await userEvent.click(
        canvas.getByRole('button', { name: 'Clear search' })
      )
      await waitFor(() =>
        expect(getTotal('content.partsQuantity')).toBe('1 674')
      )
    })

    await step('The column menu turns it off and on', async () => {
      const toggleTotalRow = async () => {
        const menuButton = getColumnMenu('Parts Qty')
        if (!menuButton) throw new Error('No Parts Qty column menu')
        await userEvent.click(menuButton)
        await userEvent.click(
          await screen.findByRole('menuitemcheckbox', {
            name: 'Show total row',
          })
        )
        await userEvent.keyboard('{Escape}')
      }
      await toggleTotalRow()
      await waitFor(() =>
        expect(
          getTotalCell({
            container: canvasElement,
            colId: 'content.partsQuantity',
          })
        ).not.toBeInTheDocument()
      )
      await toggleTotalRow()
      await waitFor(() =>
        expect(getTotal('content.partsQuantity')).toBe('1 674')
      )
    })
  },
}
