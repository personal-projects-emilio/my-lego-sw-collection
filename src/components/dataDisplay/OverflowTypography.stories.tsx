import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, screen, waitFor } from 'storybook/test'
import { makeStyles } from 'tss-react/mui'

import getVariantRow from '../../../.storybook/getVariantRow'
import VariantsTable from '../../../.storybook/VariantsTable'
import OverflowTypography from './OverflowTypography'

const longText =
  'Mock Din Djarin with a long name that does not fit in a narrow column'

const useOverflowTypographyExampleStyles = makeStyles<{ width: number }>({
  name: 'OverflowTypographyExample',
})((_theme, { width }) => ({
  box: { width },
}))

const OverflowTypographyExample = ({
  lines,
  text,
  tooltipTitle,
  width,
}: {
  lines?: number
  text: string
  tooltipTitle?: string
  width: number
}) => {
  const { classes } = useOverflowTypographyExampleStyles({ width })
  return (
    <div className={classes.box}>
      <OverflowTypography
        lines={lines}
        tooltipTitle={tooltipTitle || undefined}
      >
        {text}
      </OverflowTypography>
    </div>
  )
}

const meta = {
  component: OverflowTypographyExample,
  args: { lines: 1, text: longText, tooltipTitle: '', width: 200 },
  argTypes: {
    lines: { control: { type: 'number', min: 1, max: 5 } },
    width: { control: { type: 'range', min: 80, max: 600, step: 10 } },
  },
} satisfies Meta<typeof OverflowTypographyExample>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ step, userEvent }) => {
    await step('Keyboard focus shows the full text', async () => {
      await userEvent.tab()
      await expect(await screen.findByRole('tooltip')).toHaveTextContent(
        longText
      )
    })
  },
}

export const Variants: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <VariantsTable
      columns={['Overflow typography']}
      rows={[
        {
          label: 'Fitting',
          cells: [
            <OverflowTypographyExample
              key="fitting"
              text="Mock Darth Vader"
              width={200}
            />,
          ],
        },
        {
          label: 'Overflowing',
          cells: [
            <OverflowTypographyExample
              key="overflowing"
              text={longText}
              width={200}
            />,
          ],
        },
        {
          label: 'Two lines, fitting',
          cells: [
            <OverflowTypographyExample
              key="two-fitting"
              lines={2}
              text="Mock Darth Vader"
              width={200}
            />,
          ],
        },
        {
          label: 'Two lines, overflowing',
          cells: [
            <OverflowTypographyExample
              key="two-overflowing"
              lines={2}
              text={`${longText} and a second sentence`}
              width={200}
            />,
          ],
        },
      ]}
    />
  ),
  play: async ({ canvas, step, userEvent }) => {
    const getText = (label: string) => {
      const cell = getVariantRow({ canvas, label }).getByRole('cell')
      const text = cell.querySelector<HTMLElement>('.MuiTypography-root')
      if (!text) throw new Error(`No text in ${label}`)
      return text
    }
    const assertTooltip = async ({
      label,
      text,
    }: {
      label: string
      text: string | null
    }) => {
      await userEvent.hover(getText(label))
      if (text)
        await expect(await screen.findByRole('tooltip')).toHaveTextContent(text)
      else {
        await new Promise((resolve) => setTimeout(resolve, 700))
        await expect(screen.queryByRole('tooltip')).not.toBeInTheDocument()
      }
      await userEvent.unhover(getText(label))
      await waitFor(() =>
        expect(screen.queryByRole('tooltip')).not.toBeInTheDocument()
      )
    }

    await step('Text that fits has no tooltip', async () => {
      await assertTooltip({ label: 'Fitting', text: null })
      await assertTooltip({ label: 'Two lines, fitting', text: null })
    })

    await step('Cut text shows in full on hover', async () => {
      await assertTooltip({ label: 'Overflowing', text: longText })
      await assertTooltip({
        label: 'Two lines, overflowing',
        text: `${longText} and a second sentence`,
      })
    })
  },
}
