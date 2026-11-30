import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn } from 'storybook/test'

import VariantsTable from '../../../.storybook/VariantsTable'
import SnackbarAlert from './SnackbarAlert'

const severities = ['error', 'warning', 'info', 'success'] as const

const messages = {
  Short: 'Unable to save the set',
  Long: 'Removed from the filter because they no longer exist: Minifig ID: sw9999zz, sw9998zz, sw9997zz; Tags: gone-tag, another-gone-tag',
}

const meta = {
  component: SnackbarAlert,
  args: {
    children: messages.Short,
    onClose: fn(),
    severity: 'error',
  },
  argTypes: {
    children: { control: 'text' },
    severity: { control: 'select', options: severities },
  },
} satisfies Meta<typeof SnackbarAlert>

export default meta

type Story = StoryObj<typeof meta>

const getVariableColor = (variable: string) => {
  const probe = document.createElement('div')
  probe.style.backgroundColor = `var(${variable})`
  document.body.append(probe)
  const color = getComputedStyle(probe).backgroundColor
  probe.remove()
  return color
}

export const Default: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByRole('alert')).toHaveTextContent(messages.Short)
    await userEvent.click(canvas.getByRole('button', { name: 'Close' }))
    await expect(args.onClose).toHaveBeenCalledOnce()
  },
}

export const Variants: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <VariantsTable
      cellWidth={360}
      columns={Object.keys(messages)}
      rows={severities.map((severity) => ({
        label: severity,
        cells: Object.entries(messages).map(([length, message]) => (
          <SnackbarAlert key={length} onClose={fn()} severity={severity}>
            {message}
          </SnackbarAlert>
        )),
      }))}
    />
  ),
  play: async ({ canvas, step }) => {
    const alerts = canvas.getAllByRole('alert')
    const lengths = Object.keys(messages).length
    const getIcon = (alert: HTMLElement) =>
      alert.querySelector('.MuiAlert-icon svg')?.innerHTML
    for (const [index, severity] of severities.entries()) {
      await step(`${severity} uses its colour and icon`, async () => {
        const row = alerts.slice(index * lengths, (index + 1) * lengths)
        const color = getVariableColor(
          `--mui-palette-Alert-${severity}FilledBg`
        )
        for (const alert of row) {
          await expect(getComputedStyle(alert).backgroundColor).toBe(color)
          await expect(getIcon(alert)).toBe(getIcon(row[0]))
        }
      })
    }
    await step('each severity has its own colour and icon', async () => {
      const firsts = severities.map((_, index) => alerts[index * lengths])
      await expect(
        new Set(firsts.map((alert) => getComputedStyle(alert).backgroundColor))
          .size
      ).toBe(severities.length)
      await expect(new Set(firsts.map(getIcon)).size).toBe(severities.length)
    })
  },
}
