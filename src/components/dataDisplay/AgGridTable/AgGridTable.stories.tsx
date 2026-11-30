import { useMemo } from 'react'

import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  ItemsFilterBar,
  useItemsFilter,
} from 'components/inputs/ItemsFilterBar'
import { useCollection } from 'hooks'
import { resaleSetsFilterConfig } from 'pages/ResaleSets/resaleSetsFilterConfig'
import useResaleSetsColDefs from 'pages/ResaleSets/useResaleSetsColDefs'
import { useSetsColDefs } from 'pages/Sets/hooks'
import { defaultSetsColumnDefs } from 'pages/Sets/Sets.constants'
import { expect, screen, userEvent, waitFor, within } from 'storybook/test'
import type { ResaleSetsList } from 'types/resale'
import { getResaleTotals, getResaleValues } from 'utils/lego'

import { AgGridTable } from './table'

const mockGridResaleSets = (
  [
    ['Mock X-wing', 60, 45, 70, 4, 2],
    ['Mock TIE Fighter', 40, 30, 50, 5, 5],
    ['Mock Slave I', 80, 65, 95, 2, 1],
    ['Mock AT-AT', 160, 120, 180, 1, 0],
    ['Mock Snowspeeder', 50, 38, 60, 3, 1],
    ['Mock A-wing', 35, 25, 45, 6, 3],
    ['Mock Razor Crest', 130, 100, 150, 2, 2],
    ['Mock Naboo Starfighter', 30, 22, 40, 4, 1],
  ] satisfies [string, number, number, number, number, number][]
).map(
  (
    [
      name,
      officialPrice,
      unitBoughtPrice,
      unitSellingPrice,
      quantityBought,
      quantitySold,
    ],
    index
  ): ResaleSetsList[number] => ({
    id: 99100 + index,
    name,
    frenchName: name,
    officialPrice,
    retired: false,
    exitDate: null,
    quantityBought,
    unitBoughtPrice,
    unitSellingPrice,
    quantitySold,
    setCondition: 'sealed',
    boxCondition: 'good',
    location: 'Storage',
  })
)

const SetsGrid = () => {
  const { setsList } = useCollection()
  const setsColumnDefs = useSetsColDefs()
  return (
    <AgGridTable
      columnLayoutId="sets"
      columnDefs={setsColumnDefs}
      defaultColDef={defaultSetsColumnDefs}
      rowData={setsList}
    />
  )
}

const ResaleSetsGrid = () => {
  const columnDefs = useResaleSetsColDefs()
  const rows = useMemo(
    () =>
      mockGridResaleSets.map((resaleSet) => ({
        ...resaleSet,
        ...getResaleValues(resaleSet),
      })),
    []
  )
  const itemsFilter = useItemsFilter({
    config: resaleSetsFilterConfig,
    items: rows,
  })
  return (
    <>
      <ItemsFilterBar {...itemsFilter.barProps} />
      <AgGridTable
        columnLayoutId="resaleSets"
        columnDefs={columnDefs}
        defaultColDef={defaultSetsColumnDefs}
        getRowId={({ data }) => String(data.id)}
        getTotalRow={({ rows: visibleRows }) => ({
          id: 'Total',
          ...getResaleTotals(visibleRows),
        })}
        {...itemsFilter.gridProps}
        rowData={rows}
      />
    </>
  )
}

const meta = {
  component: SetsGrid,
  parameters: {
    docs: { story: { autoplay: true, height: '600px' } },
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
}) => container.querySelector(`[row-id="total"] [col-id="${colId}"]`)

export const TotalRow: Story = {
  render: () => <ResaleSetsGrid />,
  play: async ({ canvas, canvasElement, step }) => {
    const getTotal = (colId: string) =>
      getTotalCell({ container: canvasElement, colId })?.textContent?.replace(
        /\s/g,
        ' '
      )

    await step('The total row sums every row', async () => {
      await waitFor(() => expect(getTotal('quantityBought')).toBe('27'))
      await expect(getTotal('totalBought')).toBe('1 132 €')
    })

    await step('It follows the filter', async () => {
      await userEvent.type(
        canvas.getByRole('textbox', { name: 'Search' }),
        'X-wing'
      )
      await waitFor(() => expect(getTotal('quantityBought')).toBe('4'))
      await expect(getTotal('totalBought')).toBe('180 €')
      await userEvent.click(
        canvas.getByRole('button', { name: 'Clear search' })
      )
      await waitFor(() => expect(getTotal('quantityBought')).toBe('27'))
    })

    await step('The column menu turns it off and on', async () => {
      const toggleTotalRow = async () => {
        const menuButton = getColumnMenu('Qty bought')
        if (!menuButton) throw new Error('No Qty bought column menu')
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
          getTotalCell({ container: canvasElement, colId: 'quantityBought' })
        ).not.toBeInTheDocument()
      )
      await toggleTotalRow()
      await waitFor(() => expect(getTotal('quantityBought')).toBe('27'))
    })
  },
}
