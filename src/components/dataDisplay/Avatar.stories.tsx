import { MdImage } from 'react-icons/md'

import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'

import getVariantRow from '../../../.storybook/getVariantRow'
import VariantsTable from '../../../.storybook/VariantsTable'
import Avatar from './Avatar'

const mapContentsToChildren = {
  Icon: <MdImage />,
  Empty: undefined,
  'One digit': '3',
  'Two digits': '42',
  Ratio: '12 / 40',
  'Long ratio': '123 / 4567',
}

type Content = keyof typeof mapContentsToChildren

const mapVariantsToContents = {
  circular: ['Icon', 'Empty', 'One digit', 'Two digits'],
  rounded: ['One digit', 'Ratio', 'Long ratio'],
} satisfies Record<'circular' | 'rounded', Content[]>

const meta = {
  component: Avatar,
  args: { children: 'One digit', variant: 'circular' },
  argTypes: {
    children: {
      control: 'select',
      options: Object.keys(mapContentsToChildren),
      mapping: mapContentsToChildren,
    },
    variant: { control: 'inline-radio', options: ['circular', 'rounded'] },
  },
} satisfies Meta<typeof Avatar>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Variants: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <VariantsTable
      columns={['Avatar']}
      rows={(['circular', 'rounded'] as const).flatMap((variant) =>
        mapVariantsToContents[variant].map((content: Content) => ({
          label: `${variant}, ${content}`,
          cells: [
            <Avatar key={content} variant={variant}>
              {mapContentsToChildren[content]}
            </Avatar>,
          ],
        }))
      )}
    />
  ),
  play: async ({ canvas, step }) => {
    const getSize = (label: string) => {
      const avatar = getVariantRow({ canvas, label })
        .getByRole('cell')
        .querySelector('.MuiAvatar-root')
      if (!avatar) throw new Error(`No avatar in ${label}`)
      const { width, height } = avatar.getBoundingClientRect()
      return { width, height }
    }

    await step('Circular avatars stay a 24 px circle', async () => {
      for (const content of mapVariantsToContents.circular)
        await expect(getSize(`circular, ${content}`)).toEqual({
          width: 24,
          height: 24,
        })
    })

    await step('Rounded avatars grow with their content', async () => {
      const ratio = getSize('rounded, Ratio')
      const longRatio = getSize('rounded, Long ratio')
      await expect(ratio.height).toBe(24)
      await expect(longRatio.height).toBe(24)
      await expect(longRatio.width).toBeGreaterThan(ratio.width)
    })
  },
}
