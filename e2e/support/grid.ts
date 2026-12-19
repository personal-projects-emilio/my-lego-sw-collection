import { expect, type Locator, type Page } from '@playwright/test'

export const getGrid = ({ name, page }: { name: string; page: Page }) =>
  page.getByRole('region', { name }).getByRole('grid')

export const getColumnHeader = ({
  grid,
  name,
}: {
  grid: Locator
  name: string
}) =>
  grid.getByRole('columnheader', {
    name: new RegExp(`^${name} `),
  })

export const getGridRow = ({
  grid,
  itemId,
}: {
  grid: Locator
  itemId: number | string
}) =>
  grid.getByRole('row').filter({
    has: grid.page().getByRole('gridcell', {
      name: new RegExp(` ${itemId}$`),
    }),
  })

export const getFirstGridRow = (grid: Locator) =>
  grid.locator('[role="row"][aria-rowindex="2"]')

export const getGridCell = async ({
  column,
  grid,
  itemId,
}: {
  column: string
  grid: Locator
  itemId: number | string
}) => {
  const columnIndex = await getColumnHeader({
    grid,
    name: column,
  }).getAttribute('aria-colindex')
  return getGridRow({ grid, itemId }).locator(
    `[role="gridcell"][aria-colindex="${columnIndex}"]`
  )
}

export const expectGridRows = async ({
  grid,
  hidden,
  shown,
}: {
  grid: Locator
  hidden: (number | string)[]
  shown: (number | string)[]
}) => {
  for (const itemId of shown)
    await expect(getGridRow({ grid, itemId })).toBeVisible()
  for (const itemId of hidden)
    await expect(getGridRow({ grid, itemId })).toHaveCount(0)
}

export const editGridCell = async ({
  cell,
  value,
}: {
  cell: Locator
  value: string
}) => {
  await cell.dblclick()
  const cellEditor = cell.getByRole('spinbutton').or(cell.getByRole('textbox'))
  await cellEditor.fill(value)
  await cellEditor.press('Enter')
}

export const openColumnMenu = async ({
  name,
  page,
}: {
  name: string
  page: Page
}) => {
  await page.getByRole('button', { name: `${name} column menu` }).click()
  return page.getByRole('menu')
}

export const dragColumnHeader = async ({
  grid,
  source,
  target,
}: {
  grid: Locator
  source: string
  target: string
}) => {
  const sourceBox = await getColumnHeader({ grid, name: source }).boundingBox()
  const targetBox = await getColumnHeader({ grid, name: target }).boundingBox()
  if (!sourceBox || !targetBox) throw new Error('Missing a column header')
  const { mouse } = grid.page()
  await mouse.move(sourceBox.x + 20, sourceBox.y + sourceBox.height / 2)
  await mouse.down()
  await mouse.move(targetBox.x + 10, targetBox.y + targetBox.height / 2, {
    steps: 15,
  })
  await mouse.up()
}

export const resizeColumnHeader = async ({
  grid,
  name,
}: {
  grid: Locator
  name: string
}) => {
  const headerBox = await getColumnHeader({ grid, name }).boundingBox()
  if (!headerBox) throw new Error(`Missing the ${name} column header`)
  const edgeX = headerBox.x + headerBox.width - 2
  const middleY = headerBox.y + headerBox.height / 2
  const { mouse } = grid.page()
  await mouse.move(edgeX, middleY)
  await mouse.down()
  await mouse.move(edgeX + 150, middleY, { steps: 10 })
  await mouse.up()
}

export const getColumnWidth = async ({
  grid,
  name,
}: {
  grid: Locator
  name: string
}) => (await getColumnHeader({ grid, name }).boundingBox())?.width ?? 0
