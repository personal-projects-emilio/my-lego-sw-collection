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

// MUI hides everything in the body but the top dialog each time one opens or closes
const keepReadable = (element: HTMLDivElement) => {
  const observer = new MutationObserver(() =>
    element.removeAttribute('aria-hidden')
  )
  observer.observe(element, { attributeFilter: ['aria-hidden'] })
  return () => observer.disconnect()
}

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
          <div ref={keepReadable}>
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
          </div>
        </Portal>
      )}
    </SnackbarContext.Provider>
  )
}

export default SnackbarProvider
