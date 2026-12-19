import { type FC, type PropsWithChildren, useState } from 'react'

import { type AlertColor, Portal, Snackbar } from '@mui/material'
import SnackbarAlert from 'components/feedback/SnackbarAlert'

import {
  autoHideDuration,
  SnackbarContext,
  type SnackbarRequest,
} from './SnackbarProvider.constants'

type QueuedMessage = { key: number; message: string; severity: AlertColor }

let nextKey = 0

const SnackbarProvider: FC<PropsWithChildren> = ({ children }) => {
  const [queue, setQueue] = useState<QueuedMessage[]>([])
  const [isOpen, setIsOpen] = useState(true)
  const [showSnackbar] = useState(
    () =>
      ({ message, severity = 'error', cause }: SnackbarRequest) => {
        if (cause !== undefined) console.error(message, cause)
        setQueue((messages) =>
          messages.some((queued) => queued.message === message)
            ? messages
            : [...messages, { key: nextKey++, message, severity }]
        )
      }
  )
  const [current] = queue

  return (
    <SnackbarContext.Provider value={showSnackbar}>
      {children}
      {current && (
        <Portal>
          <Snackbar
            key={current.key}
            anchorOrigin={{ horizontal: 'center', vertical: 'bottom' }}
            autoHideDuration={autoHideDuration}
            onClose={(_event, reason) => {
              if (reason !== 'clickaway') setIsOpen(false)
            }}
            open={isOpen}
            slotProps={{
              transition: {
                onExited: () => {
                  setQueue(([, ...rest]) => rest)
                  setIsOpen(true)
                },
              },
            }}
          >
            <SnackbarAlert
              onClose={() => setIsOpen(false)}
              severity={current.severity}
            >
              {current.message}
            </SnackbarAlert>
          </Snackbar>
        </Portal>
      )}
    </SnackbarContext.Provider>
  )
}

export default SnackbarProvider
