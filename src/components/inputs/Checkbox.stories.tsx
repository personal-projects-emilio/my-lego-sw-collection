import { type ComponentProps, useState } from 'react'

import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, waitFor } from 'storybook/test'

import getVariantRow from '../../../.storybook/getVariantRow'
import VariantsTable from '../../../.storybook/VariantsTable'
import Checkbox from './Checkbox'

const mapStatesToValues = {
  Unchecked: false,
  Checked: true,
  Indeterminate: null,
}

type CheckboxProps = ComponentProps<typeof Checkbox>

const CheckboxExample = ({
  onChange,
  value,
  ...props
}: Omit<CheckboxProps, 'onChange'> &
  Partial<Pick<CheckboxProps, 'onChange'>>) => {
  const [state, setState] = useState(value)
  return (
    <Checkbox
      {...props}
      onChange={(next) => {
        setState(next)
        onChange?.(next)
      }}
      value={state}
    />
  )
}

const variants = [
  { label: 'Unchecked', value: false },
  { label: 'Checked', value: true },
  { label: 'Indeterminate', value: null, isIndeterminate: true },
  { label: 'Disabled unchecked', value: false, disabled: true },
  { label: 'Disabled checked', value: true, disabled: true },
  {
    label: 'Disabled indeterminate',
    value: null,
    isIndeterminate: true,
    disabled: true,
  },
] satisfies {
  label: string
  value: boolean | null
  isIndeterminate?: boolean
  disabled?: boolean
}[]

const meta = {
  component: Checkbox,
  render: (args) => <CheckboxExample key={String(args.value)} {...args} />,
  args: {
    disabled: false,
    isIndeterminate: false,
    label: 'Retired',
    onChange: fn(),
    value: false,
  },
  argTypes: {
    value: {
      control: 'inline-radio',
      options: Object.keys(mapStatesToValues),
      mapping: mapStatesToValues,
    },
  },
} satisfies Meta<typeof Checkbox>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    const checkbox = canvas.getByRole('checkbox', { name: 'Retired' })
    await userEvent.click(checkbox)
    await waitFor(() => expect(checkbox).toBeChecked())
  },
}

export const Variants: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <VariantsTable
      columns={['Checkbox']}
      rows={variants.map((props) => ({
        label: props.label,
        cells: [<CheckboxExample key="checkbox" {...props} />],
      }))}
    />
  ),
  play: async ({ canvas, step, userEvent }) => {
    const getBox = (label: string) =>
      getVariantRow({ canvas, label }).getByRole('checkbox')

    await step('Three states cycle: any, checked, unchecked', async () => {
      const box = getBox('Indeterminate')
      await expect(box).toHaveAttribute('data-indeterminate', 'true')
      await userEvent.click(box)
      await waitFor(() => expect(box).toBeChecked())
      await userEvent.click(box)
      await waitFor(() => expect(box).not.toBeChecked())
      await expect(box).toHaveAttribute('data-indeterminate', 'false')
      await userEvent.click(box)
      await waitFor(() =>
        expect(box).toHaveAttribute('data-indeterminate', 'true')
      )
    })

    await step('Disabled boxes are disabled', async () => {
      for (const label of [
        'Disabled unchecked',
        'Disabled checked',
        'Disabled indeterminate',
      ])
        await expect(getBox(label)).toBeDisabled()
    })
  },
}
