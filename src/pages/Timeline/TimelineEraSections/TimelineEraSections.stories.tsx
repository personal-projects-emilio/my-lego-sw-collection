import { useMemo } from 'react'

import type { Meta, StoryObj } from '@storybook/react-vite'
import { useCollection, useTimeline } from 'hooks'
import { expect, fn, waitFor } from 'storybook/test'
import type { TimelineId } from 'types/timeline'

import { countItems } from './counts'
import TimelineEraSections from './TimelineEraSections'

const CollectionTimeline = ({
  onSelect,
}: {
  onSelect: (id: TimelineId) => void
}) => {
  const { setsList, minifigsList } = useCollection()
  const timeline = useTimeline()
  const counts = useMemo(
    () => countItems({ setsList, minifigsList }),
    [setsList, minifigsList]
  )
  return (
    <TimelineEraSections
      counts={counts}
      onSelect={onSelect}
      timeline={timeline}
    />
  )
}

const meta = {
  component: CollectionTimeline,
  args: { onSelect: fn() },
} satisfies Meta<typeof CollectionTimeline>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ args, canvas, step, userEvent }) => {
    const getTop = (name: RegExp) =>
      canvas.getByRole('button', { name }).getBoundingClientRect().top
    const getDistance = () =>
      getTop(/Empire Strikes Back/) - getTop(/A New Hope/)
    await canvas.findAllByRole('button', { name: /\d+ sets? ·/ })

    await step('Clicking a title selects it', async () => {
      await userEvent.click(canvas.getByRole('button', { name: /A New Hope/ }))
      await expect(args.onSelect).toHaveBeenCalledWith('a-new-hope')
    })

    await step(
      'Space by years moves titles, and turning it off moves them again',
      async () => {
        const spacing = canvas.getByRole('switch', { name: 'Space by years' })
        await userEvent.click(spacing)
        await expect(spacing).toBeChecked()
        const proportionalDistance = getDistance()
        await userEvent.click(spacing)
        await expect(spacing).not.toBeChecked()
        await waitFor(() =>
          expect(getDistance()).not.toBe(proportionalDistance)
        )
      }
    )
  },
}
