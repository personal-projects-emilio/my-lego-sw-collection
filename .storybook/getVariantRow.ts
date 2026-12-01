import { within } from 'storybook/test'

const getVariantRow = ({
  canvas,
  label,
}: {
  canvas: ReturnType<typeof within>
  label: string
}) => {
  const row = canvas.getByRole('rowheader', { name: label }).closest('tr')
  if (!row) throw new Error(`No variant row named ${label}`)
  return within(row)
}

export default getVariantRow
