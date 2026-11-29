import { type FC, type PropsWithChildren, useState } from 'react'

import { Alert, type AlertColor, Snackbar } from '@mui/material'

import {
  autoHideDuration,
  SnackbarContext,
  type SnackbarRequest,
} from './SnackbarProvider.constants'
import useSnackbarProviderStyles from './SnackbarProvider.styles'

type QueuedMessage = { key: number; message: string; severity: AlertColor }

let nextKey = 0

const SnackbarProvider: FC<PropsWithChildren> = ({ children }) => {
  const { classes } = useSnackbarProviderStyles()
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
          <Alert
            classes={{ root: classes.alert, action: classes.action }}
            onClose={() => setIsOpen(false)}
            severity={current.severity}
            variant="filled"
          >
            {current.message}
          </Alert>
        </Snackbar>
      )}
    </SnackbarContext.Provider>
  )
}

export default SnackbarProvider
