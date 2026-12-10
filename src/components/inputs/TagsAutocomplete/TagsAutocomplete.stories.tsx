import { useState } from 'react'

import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, screen, userEvent, waitFor } from 'storybook/test'
import type { TagId, TagTarget } from 'types/tags'

import getVariantRow from '../../../../.storybook/getVariantRow'
import VariantsTable from '../../../../.storybook/VariantsTable'
import TagsAutocomplete from './TagsAutocomplete'

type TagsAutocompleteExampleProps = {
  disabled?: boolean
  hasInheritedTags?: boolean
  initialValue?: TagId[]
  itemType?: TagTarget
  label?: string
  mode?: 'store' | 'filter'
}

const TagsAutocompleteExample = ({
  hasInheritedTags,
  initialValue = [],
  label,
  ...props
}: TagsAutocompleteExampleProps) => {
  const [value, setValue] = useState(initialValue)
  return (
    <TagsAutocomplete
      {...props}
      inheritedTags={
        hasInheritedTags ? { 'darth-vader': ['99002-2'] } : undefined
      }
      onChange={setValue}
      textFieldProps={{ label }}
      value={value}
    />
  )
}

const variants = [
  { label: 'Empty', props: {} },
  {
    label: 'Stored tags',
    props: { initialValue: ['luke-skywalker', 'exclusive'] },
  },
  {
    label: 'Inherited tags',
    props: { initialValue: ['exclusive'], hasInheritedTags: true },
  },
  {
    label: 'Many tags',
    props: {
      initialValue: [
        'luke-skywalker',
        'darth-vader',
        'starfighter',
        'exclusive',
      ],
      itemType: 'sets',
    },
  },
  {
    label: 'Filter',
    props: { initialValue: ['jedi', 'sith'], mode: 'filter' },
  },
  {
    label: 'Disabled',
    props: { initialValue: ['luke-skywalker'], disabled: true },
  },
] satisfies { label: string; props: TagsAutocompleteExampleProps }[]

const meta = {
  component: TagsAutocompleteExample,
  args: {
    disabled: false,
    hasInheritedTags: true,
    initialValue: ['luke-skywalker', 'exclusive'],
    itemType: 'minifigs',
    label: 'Tags',
    mode: 'store',
  },
  argTypes: {
    initialValue: { table: { disable: true } },
    itemType: { control: 'inline-radio', options: ['minifigs', 'sets'] },
    mode: { control: 'inline-radio', options: ['store', 'filter'] },
  },
} satisfies Meta<typeof TagsAutocompleteExample>

export default meta

type Story = StoryObj<typeof meta>

const getChips = (container: HTMLElement) => [
  ...container.querySelectorAll<HTMLElement>('.MuiChip-root'),
]

const getChipLabels = (container: HTMLElement) =>
  getChips(container).map((chip) => chip.textContent)

const getChip = ({
  container,
  label,
}: {
  container: HTMLElement
  label: string
}) => {
  const chip = getChips(container).find((item) => item.textContent === label)
  if (!chip) throw new Error(`No chip named ${label}`)
  return chip
}

const removeChip = async (chip: HTMLElement) => {
  const deleteIcon = chip.querySelector('.MuiChip-deleteIcon')
  if (!deleteIcon) throw new Error(`${chip.textContent} cannot be removed`)
  await userEvent.click(deleteIcon)
}

const openOptions = async (input: HTMLElement) => {
  await userEvent.click(input)
  await userEvent.keyboard('{ArrowDown}')
  await screen.findByRole('listbox')
}

const pickOption = async ({
  input,
  name,
}: {
  input: HTMLElement
  name: RegExp
}) => {
  await openOptions(input)
  await userEvent.click(screen.getByRole('option', { name }))
  await userEvent.keyboard('{Escape}')
}

const assertOptionDisabled = async ({
  input,
  name,
}: {
  input: HTMLElement
  name: RegExp
}) => {
  await openOptions(input)
  await expect(screen.getByRole('option', { name })).toHaveAttribute(
    'aria-disabled',
    'true'
  )
  await userEvent.keyboard('{Escape}')
}

export const Default: Story = {
  play: async ({ canvas, canvasElement, step }) => {
    const input = canvas.getByRole('combobox', { name: 'Tags' })

    await step('An inherited tag cannot be removed or picked', async () => {
      const inherited = getChip({
        container: canvasElement,
        label: 'Sith › Darth Vader',
      })
      await expect(
        inherited.querySelector('.MuiChip-deleteIcon')
      ).not.toBeInTheDocument()
      await assertOptionDisabled({ input, name: /^Sith › Darth Vader,/ })
    })

    await step('Removing a stored tag', async () => {
      await removeChip(
        getChip({ container: canvasElement, label: 'Jedi › Luke Skywalker' })
      )
      await expect(getChipLabels(canvasElement)).toEqual([
        'Sith › Darth Vader',
        'Exclusive',
      ])
    })

    await step('Picking a tag adds it', async () => {
      await pickOption({ input, name: /^Jedi › Luke Skywalker/ })
      await expect(getChipLabels(canvasElement)).toContain(
        'Jedi › Luke Skywalker'
      )
    })

    const pencil = canvas.getByRole('button', {
      name: 'Edit the tag vocabulary',
    })

    await step('Keys on the pencil leave the tags alone', async () => {
      const chipLabels = getChipLabels(canvasElement)
      pencil.focus()
      await userEvent.keyboard('{Backspace}{ArrowLeft}{Delete}')
      await expect(getChipLabels(canvasElement)).toEqual(chipLabels)
      await expect(pencil).toHaveFocus()
    })

    await step('The pencil opens the tags drawer', async () => {
      await userEvent.click(pencil)
      await waitFor(() =>
        expect(screen.getByRole('dialog', { name: /Tags/ })).toBeVisible()
      )
    })
  },
}

export const Variants: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <VariantsTable
      columns={['Tags autocomplete']}
      cellWidth={480}
      rows={variants.map(({ label, props }) => ({
        label,
        cells: [
          <TagsAutocompleteExample key={label} label="Tags" {...props} />,
        ],
      }))}
    />
  ),
  play: async ({ canvas, step }) => {
    const getFilterRow = () => getVariantRow({ canvas, label: 'Filter' })
    const getFilterInput = () => getFilterRow().getByRole('combobox')
    const getFilterElement = () => {
      const row = getFilterInput().closest('tr')
      if (!row) throw new Error('No filter row')
      return row
    }

    await step('In a filter, a picked tag covers its children', async () => {
      await assertOptionDisabled({
        input: getFilterInput(),
        name: /^Jedi › Luke Skywalker, Included in Jedi/,
      })
    })

    await step('Removing the parent frees its children', async () => {
      await removeChip(
        getChip({ container: getFilterElement(), label: 'Sith' })
      )
      await pickOption({ input: getFilterInput(), name: /^Sith › Darth Vader/ })
      await expect(getChipLabels(getFilterElement())).toEqual([
        'Jedi',
        'Sith › Darth Vader',
      ])
    })

    await step('Disabled cannot be edited', async () => {
      await expect(
        getVariantRow({ canvas, label: 'Disabled' }).getByRole('combobox')
      ).toBeDisabled()
    })
  },
}
