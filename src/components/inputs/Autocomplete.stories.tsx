import { useState } from 'react'

import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, screen, userEvent } from 'storybook/test'

import getVariantRow from '../../../.storybook/getVariantRow'
import VariantsTable from '../../../.storybook/VariantsTable'
import Autocomplete from './Autocomplete'

const options = [
  'Original Trilogy',
  'Prequel Trilogy',
  'Sequel Trilogy',
  'The Mandalorian',
  'The Clone Wars',
]

type AutocompleteExampleProps = {
  disabled?: boolean
  error?: boolean
  freeSolo?: boolean
  helperText?: string
  initialValue?: string | string[] | null
  label?: string
  multiple?: boolean
  placeholder?: string
}

const AutocompleteExample = ({
  error,
  helperText,
  initialValue,
  label,
  multiple,
  placeholder,
  ...props
}: AutocompleteExampleProps) => {
  const [value, setValue] = useState(initialValue ?? (multiple ? [] : null))
  return (
    <Autocomplete
      {...props}
      key={String(multiple)}
      multiple={multiple}
      onChange={setValue}
      options={options}
      textFieldProps={{ error, helperText, label, placeholder }}
      value={value}
    />
  )
}

const variants = [
  { label: 'Empty', props: { placeholder: 'Pick a subtheme' } },
  { label: 'Single value', props: { initialValue: 'Original Trilogy' } },
  {
    label: 'Multiple values',
    props: {
      multiple: true,
      initialValue: ['Original Trilogy', 'The Mandalorian'],
    },
  },
  { label: 'Many values', props: { multiple: true, initialValue: options } },
  { label: 'Free solo', props: { freeSolo: true, initialValue: 'Mock' } },
  {
    label: 'Error',
    props: { error: true, helperText: 'Subtheme is required' },
  },
  {
    label: 'Disabled',
    props: { disabled: true, initialValue: 'Original Trilogy' },
  },
] satisfies { label: string; props: AutocompleteExampleProps }[]

const meta = {
  component: AutocompleteExample,
  args: {
    disabled: false,
    error: false,
    freeSolo: false,
    helperText: '',
    label: 'Subtheme',
    multiple: false,
    placeholder: '',
  },
  argTypes: { initialValue: { table: { disable: true } } },
} satisfies Meta<typeof AutocompleteExample>

export default meta

type Story = StoryObj<typeof meta>

const getChipLabels = (row: ReturnType<typeof getVariantRow>) =>
  [
    ...(row
      .getByRole('combobox')
      .closest('td')
      ?.querySelectorAll('.MuiChip-root') ?? []),
  ].map((chip) => chip.textContent)

export const Default: Story = {
  play: async ({ canvas, step }) => {
    const input = canvas.getByRole('combobox', { name: 'Subtheme' })

    await step('Clicking opens the options and picks one', async () => {
      await userEvent.click(input)
      await userEvent.click(
        await screen.findByRole('option', { name: 'Prequel Trilogy' })
      )
      await expect(input).toHaveValue('Prequel Trilogy')
    })

    await step('Enter picks the first option that matches', async () => {
      await userEvent.clear(input)
      await userEvent.type(input, 'mand{Enter}')
      await expect(input).toHaveValue('The Mandalorian')
    })

    await step('The selected option is disabled in the list', async () => {
      await userEvent.click(input)
      await expect(
        await screen.findByRole('option', { name: 'The Mandalorian' })
      ).toHaveAttribute('aria-disabled', 'true')
      await userEvent.keyboard('{Escape}')
    })

    await step('Clear empties it', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Clear' }))
      await expect(input).toHaveValue('')
    })
  },
}

export const Variants: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <VariantsTable
      columns={['Autocomplete']}
      cellWidth={600}
      rows={variants.map(({ label, props }) => ({
        label,
        cells: [
          <AutocompleteExample key={label} label="Subtheme" {...props} />,
        ],
      }))}
    />
  ),
  play: async ({ canvas, step }) => {
    await step('Multiple values stay sorted', async () => {
      const row = getVariantRow({ canvas, label: 'Multiple values' })
      await userEvent.click(row.getByRole('combobox'))
      await userEvent.click(
        await screen.findByRole('option', { name: 'Prequel Trilogy' })
      )
      await expect(getChipLabels(row)).toEqual([
        'Original Trilogy',
        'Prequel Trilogy',
        'The Mandalorian',
      ])
    })

    await step('Backspace removes the last value', async () => {
      const row = getVariantRow({ canvas, label: 'Multiple values' })
      await userEvent.type(row.getByRole('combobox'), '{Backspace}')
      await expect(getChipLabels(row)).toEqual([
        'Original Trilogy',
        'Prequel Trilogy',
      ])
    })

    await step('Free solo keeps a new value', async () => {
      const input = getVariantRow({ canvas, label: 'Free solo' }).getByRole(
        'combobox'
      )
      await userEvent.clear(input)
      await userEvent.type(input, 'Mock Saga{Enter}')
      await expect(input).toHaveValue('Mock Saga')
    })

    await step('Free solo still picks a matching option on Enter', async () => {
      const input = getVariantRow({ canvas, label: 'Free solo' }).getByRole(
        'combobox'
      )
      await userEvent.clear(input)
      await userEvent.type(input, 'clone{Enter}')
      await expect(input).toHaveValue('The Clone Wars')
    })

    await step('Disabled cannot be edited', async () => {
      await expect(
        getVariantRow({ canvas, label: 'Disabled' }).getByRole('combobox')
      ).toBeDisabled()
    })
  },
}
