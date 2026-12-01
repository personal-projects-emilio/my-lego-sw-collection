import { useEffect } from 'react'
import { useForm } from 'react-hook-form'

import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent } from 'storybook/test'

import getVariantRow from '../../../.storybook/getVariantRow'
import VariantsTable from '../../../.storybook/VariantsTable'
import FormTextField from './FormTextField'

type FormTextFieldExampleProps = {
  defaultValue?: string
  disabled?: boolean
  helperText?: string
  isRequired?: boolean
  isValidated?: boolean
  label?: string
  multiline?: boolean
  placeholder?: string
  type?: 'text' | 'number'
}

const FormTextFieldExample = ({
  defaultValue = '',
  isRequired,
  isValidated,
  type = 'text',
  ...props
}: FormTextFieldExampleProps) => {
  const { control, trigger } = useForm<{ value: string }>({
    defaultValues: { value: defaultValue },
  })
  useEffect(() => {
    if (isValidated) void trigger('value')
  }, [isValidated, isRequired, trigger])
  return (
    <FormTextField
      {...props}
      control={control}
      name="value"
      required={isRequired}
      rules={{ required: isRequired && 'This field is required' }}
      type={type}
    />
  )
}

const variants = [
  { label: 'Filled', props: { defaultValue: 'Mock X-wing' } },
  { label: 'Empty', props: { placeholder: 'Mock X-wing' } },
  {
    label: 'Helper text',
    props: { defaultValue: '474', helperText: 'Pieces in the box' },
  },
  { label: 'Number', props: { defaultValue: '474', type: 'number' } },
  { label: 'Required', props: { isRequired: true } },
  { label: 'Invalid', props: { isRequired: true, isValidated: true } },
  {
    label: 'Multiline',
    props: {
      defaultValue: 'Second copy still sealed\nBox slightly dented',
      multiline: true,
    },
  },
  { label: 'Disabled', props: { defaultValue: 'Mock X-wing', disabled: true } },
] satisfies { label: string; props: FormTextFieldExampleProps }[]

const meta = {
  component: FormTextFieldExample,
  args: {
    defaultValue: 'Mock X-wing',
    disabled: false,
    helperText: '',
    isRequired: false,
    isValidated: false,
    label: 'Name',
    multiline: false,
    placeholder: '',
    type: 'text',
  },
  argTypes: { type: { control: 'inline-radio', options: ['text', 'number'] } },
} satisfies Meta<typeof FormTextFieldExample>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox', { name: 'Name' })
    await userEvent.clear(input)
    await userEvent.type(input, 'Mock Y-wing')
    await expect(input).toHaveValue('Mock Y-wing')
  },
}

export const Variants: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <VariantsTable
      columns={['Form text field']}
      cellWidth={280}
      rows={variants.map(({ label, props }) => ({
        label,
        cells: [<FormTextFieldExample key={label} label="Name" {...props} />],
      }))}
    />
  ),
  play: async ({ canvas, step }) => {
    const getField = (label: string) =>
      getVariantRow({ canvas, label }).getByLabelText(/Name/)

    await step('The helper text describes the field', async () => {
      await expect(getField('Helper text')).toHaveAccessibleDescription(
        'Pieces in the box'
      )
    })

    await step('A failed rule replaces it with the error', async () => {
      const field = getField('Invalid')
      await expect(field).toBeInvalid()
      await expect(field).toHaveAccessibleDescription('This field is required')
    })

    await step('Required, number, multiline and disabled', async () => {
      await expect(getField('Required')).toBeRequired()
      await expect(getField('Number')).toHaveAttribute('type', 'number')
      await expect(getField('Multiline').tagName).toBe('TEXTAREA')
      await expect(getField('Disabled')).toBeDisabled()
    })
  },
}
