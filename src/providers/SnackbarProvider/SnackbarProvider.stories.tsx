import { Button, Dialog, DialogContent, DialogTitle } from '@mui/material'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, screen, userEvent, waitFor } from 'storybook/test'

import { type SnackbarRequest, useSnackbar } from './SnackbarProvider.constants'

const SnackbarTrigger = ({ requests }: { requests: SnackbarRequest[] }) => {
  const showSnackbar = useSnackbar()
  return (
    <Button onClick={() => requests.forEach(showSnackbar)} variant="contained">
      Show messages
    </Button>
  )
}

const showMessages = () =>
  userEvent.click(screen.getByRole('button', { name: 'Show messages' }))

const closeAlert = () =>
  userEvent.click(screen.getByRole('button', { name: 'Close' }))

const meta = {
  component: SnackbarTrigger,
  parameters: { docs: { story: { height: '240px' } } },
  argTypes: { requests: { control: false } },
} satisfies Meta<typeof SnackbarTrigger>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    requests: [
      { message: 'Unable to save the set' },
      { message: 'Unable to save the set' },
      { message: 'Unable to save the minifig' },
    ],
  },
  play: async () => {
    await showMessages()
    const alerts = await screen.findAllByRole('alert')
    await expect(alerts).toHaveLength(1)
    await expect(alerts[0]).toHaveTextContent('Unable to save the set')

    await closeAlert()
    const next = await screen.findByText('Unable to save the minifig')
    await waitFor(() => expect(next).toBeVisible())
    await expect(screen.queryByText('Unable to save the set')).toBeNull()

    await closeAlert()
    await waitFor(() => expect(screen.queryByRole('alert')).toBeNull())
  },
}

export const InsideDialog: Story = {
  tags: ['!autodocs', '!dev'],
  args: { requests: [{ message: 'Unable to add the set' }] },
  render: (args) => (
    <Dialog open>
      <DialogTitle>Add a set</DialogTitle>
      <DialogContent>
        <SnackbarTrigger {...args} />
      </DialogContent>
    </Dialog>
  ),
  play: async () => {
    await showMessages()
    await expect(await screen.findByRole('alert')).toHaveTextContent(
      'Unable to add the set'
    )
  },
}
