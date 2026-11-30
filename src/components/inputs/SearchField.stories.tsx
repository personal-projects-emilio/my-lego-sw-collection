import { useState } from 'react'

import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, screen, waitFor } from 'storybook/test'

import getVariantRow from '../../../.storybook/getVariantRow'
import VariantsTable from '../../../.storybook/VariantsTable'
import SearchField from './SearchField'

const SearchFieldExample = ({
  initialValue = '',
  label,
}: {
  initialValue?: string
  label?: string
}) => {
  const [value, setValue] = useState(initialValue)
  return <SearchField label={label} onChange={setValue} value={value} />
}

const meta = {
  component: SearchFieldExample,
  args: { initialValue: '', label: 'Search columns' },
} satisfies Meta<typeof SearchFieldExample>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Search columns' })
    await userEvent.type(input, 'price')
    await expect(input).toHaveValue('price')
    await userEvent.click(canvas.getByRole('button', { name: /clear/i }))
    await expect(input).toHaveValue('')
    await expect(input).toHaveFocus()
  },
}

export const Variants: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <VariantsTable
      columns={['Search field']}
      cellWidth={240}
      rows={[
        { label: 'Empty', cells: [<SearchFieldExample key="empty" />] },
        {
          label: 'Filled',
          cells: [<SearchFieldExample key="filled" initialValue="price" />],
        },
        {
          label: 'Long value',
          cells: [
            <SearchFieldExample
              key="long"
              initialValue="a search longer than the field is wide"
            />,
          ],
        },
        {
          label: 'Custom label',
          cells: [<SearchFieldExample key="label" label="Search tags" />],
        },
      ]}
    />
  ),
  play: async ({ canvas, step, userEvent }) => {
    const getInput = (label: string) =>
      getVariantRow({ canvas, label }).getByRole('textbox')

    await step('A cut value shows in full in a tooltip', async () => {
      await userEvent.hover(getInput('Long value'))
      await expect(await screen.findByRole('tooltip')).toHaveTextContent(
        'a search longer than the field is wide'
      )
      await userEvent.unhover(getInput('Long value'))
      await waitFor(() =>
        expect(screen.queryByRole('tooltip')).not.toBeInTheDocument()
      )
    })

    await step('A value that fits has no tooltip', async () => {
      await userEvent.hover(getInput('Filled'))
      await new Promise((resolve) => setTimeout(resolve, 700))
      await expect(screen.queryByRole('tooltip')).not.toBeInTheDocument()
    })
  },
}
