import { createContext, useContext } from 'react'

import type { AlertColor } from '@mui/material'

export type SnackbarRequest = {
  message: string
  severity?: AlertColor
  cause?: unknown
}

export const autoHideDuration = 6000

export const SnackbarContext = createContext<
  (request: SnackbarRequest) => void
>(() => undefined)

export const useSnackbar = () => useContext(SnackbarContext)
