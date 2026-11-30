import { useState } from 'react'

import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, screen, userEvent, waitFor, within } from 'storybook/test'
import type { TimelineId } from 'types/timeline'

import VariantsTable from '../../../../.storybook/VariantsTable'
import TimelineField from './TimelineField'

type TimelineFieldExampleProps = {
  hasInherited?: boolean
  initialValue?: TimelineId[]
  label?: string
  placeholder?: string
  size?: 'medium' | 'small'
}

const TimelineFieldExample = ({
  hasInherited,
  initialValue = [],
  ...props
}: TimelineFieldExampleProps) => {
  const [value, setValue] = useState(initialValue)
  return (
    <TimelineField
      {...props}
      inherited={
        hasInherited ? { 'empire-strikes-back': ['75192-1'] } : undefined
      }
      onChange={setValue}
      value={value}
    />
  )
}

const variants = [
  { label: 'Empty', props: { placeholder: 'Pick eras, trilogies or titles' } },
  { label: 'Picked', props: { initialValue: ['a-new-hope'] } },
  {
    label: 'Inherited',
    props: { initialValue: ['the-mandalorian'], hasInherited: true },
  },
  { label: 'Small', props: { initialValue: ['a-new-hope'], size: 'small' } },
] satisfies { label: string; props: TimelineFieldExampleProps }[]

const meta = {
  component: TimelineFieldExample,
  parameters: { docs: { story: { height: '420px' } } },
  args: {
    hasInherited: true,
    initialValue: ['a-new-hope'],
    label: 'Timeline',
    placeholder: 'Pick eras, trilogies or titles',
    size: 'medium',
  },
  argTypes: {
    initialValue: { table: { disable: true } },
    size: { control: 'inline-radio', options: ['medium', 'small'] },
  },
} satisfies Meta<typeof TimelineFieldExample>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvas, canvasElement, step }) => {
    const input = canvas.getByRole('combobox', { name: 'Timeline' })
    const getPicker = () =>
      within(screen.getByRole('group', { name: 'Timeline options' }))
    const getPick = (name: RegExp) => getPicker().getByRole('button', { name })

    await step('Clicking the field opens the picker', async () => {
      await userEvent.click(input)
      await expect(input).toHaveAttribute('aria-expanded', 'true')
    })

    await step(
      'A picked title marks its trilogy as partly picked',
      async () => {
        await expect(getPick(/A New Hope/)).toHaveAttribute(
          'aria-pressed',
          'true'
        )
        await expect(getPick(/^Original Trilogy$/)).toHaveAttribute(
          'aria-pressed',
          'mixed'
        )
      }
    )

    await step('An inherited title is locked', async () => {
      const inherited = getPick(
        /The Empire Strikes Back, Inherited from 75192-1/
      )
      await expect(inherited).toHaveAttribute('aria-disabled', 'true')
    })

    await step('Picking and unpicking titles', async () => {
      await userEvent.click(getPick(/The Mandalorian/))
      await expect(getPick(/The Mandalorian/)).toHaveAttribute(
        'aria-pressed',
        'true'
      )
      await userEvent.click(getPick(/A New Hope/))
      await expect(getPick(/A New Hope/)).toHaveAttribute(
        'aria-pressed',
        'false'
      )
      await expect(canvasElement).toHaveTextContent('The Mandalorian')
    })

    await step('Escape closes the picker and keeps the focus', async () => {
      await userEvent.keyboard('{Escape}')
      await waitFor(() =>
        expect(input).toHaveAttribute('aria-expanded', 'false')
      )
      await expect(input).toHaveFocus()
    })
  },
}

export const Variants: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <VariantsTable
      columns={['Timeline field']}
      cellWidth={480}
      rows={variants.map(({ label, props }) => ({
        label,
        cells: [<TimelineFieldExample key={label} {...props} />],
      }))}
    />
  ),
}
