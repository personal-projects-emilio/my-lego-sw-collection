import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'

import VariantsTable from '../../../.storybook/VariantsTable'
import LogoLink, { type LogoLinkProps } from './LogoLink'

const sizes = ['small', 'medium', 'large'] as const

const links = [
  {
    target: 'brickset',
    variant: 'minifig',
    id: 'sw0001a',
    href: 'https://brickset.com/minifigs/sw0001a',
  },
  {
    target: 'brickset',
    variant: 'set',
    id: '75192-1',
    href: 'https://brickset.com/sets/75192-1',
  },
  {
    target: 'bricklink',
    variant: 'minifig',
    id: 'sw0001a',
    href: 'https://www.bricklink.com/v2/catalog/catalogitem.page?M=sw0001a',
  },
  {
    target: 'bricklink',
    variant: 'set',
    id: '75192-1',
    href: 'https://www.bricklink.com/v2/catalog/catalogitem.page?S=75192-1',
  },
] satisfies (Omit<LogoLinkProps, 'size'> & { href: string })[]

const meta = {
  component: LogoLink,
  args: {
    id: 'sw0001a',
    size: 'medium',
    target: 'brickset',
    variant: 'minifig',
  },
  argTypes: {
    id: { control: 'text' },
    size: { control: 'inline-radio', options: sizes },
    target: { control: 'inline-radio', options: ['brickset', 'bricklink'] },
    variant: { control: 'inline-radio', options: ['minifig', 'set'] },
  },
} satisfies Meta<typeof LogoLink>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link')).toHaveAttribute(
      'href',
      'https://brickset.com/minifigs/sw0001a'
    )
  },
}

export const Variants: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <VariantsTable
      columns={[...sizes]}
      rows={links.map(({ target, variant, id }) => ({
        label: `${target}, ${variant}`,
        cells: sizes.map((size) => (
          <LogoLink
            key={size}
            id={id}
            size={size}
            target={target}
            variant={variant}
          />
        )),
      }))}
    />
  ),
  play: async ({ canvas }) => {
    for (const { target, variant, id, href } of links) {
      const name = `Link to the ${target} page of the ${variant} ${id}`
      const anchors = canvas.getAllByRole('link', { name })
      await expect(anchors).toHaveLength(sizes.length)
      for (const anchor of anchors)
        await expect(anchor).toHaveAttribute('href', href)
    }
  },
}
