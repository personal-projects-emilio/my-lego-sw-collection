import { forwardRef } from 'react'

import { Alert, type AlertProps } from '@mui/material'
import { makeStyles } from 'tss-react/mui'

type SnackbarAlertProps = Pick<AlertProps, 'children' | 'onClose' | 'severity'>

const useSnackbarAlertStyles = makeStyles({ name: 'SnackbarAlert' })({
  alert: {
    alignItems: 'center',
  },
  action: {
    paddingTop: 0,
  },
})

const SnackbarAlert = forwardRef<HTMLDivElement, SnackbarAlertProps>(
  (props, ref) => {
    const { classes } = useSnackbarAlertStyles()
    return (
      <Alert
        {...props}
        ref={ref}
        classes={{ root: classes.alert, action: classes.action }}
        variant="filled"
      />
    )
  }
)

export default SnackbarAlert
