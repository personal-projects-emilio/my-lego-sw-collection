import type { FC, PropsWithChildren } from 'react'

import { createTheme, ThemeProvider } from '@mui/material'
import { makeStyles } from 'tss-react/mui'

type DocsCanvasProps = PropsWithChildren<{ height?: string }>

const useDocsCanvasStyles = makeStyles<{ height?: string }>({
  name: 'DocsCanvas',
})((_theme, { height }) => ({
  canvas: {
    minHeight: height,
    position: 'relative',
    transform: 'translateZ(0)',
  },
}))

const modalDefaultProps = {
  disableAutoFocus: true,
  disableEnforceFocus: true,
  disablePortal: true,
  disableScrollLock: true,
}

const popoverDefaultProps = {
  disableAutoFocus: false,
  disableEnforceFocus: false,
  disablePortal: false,
  disableScrollLock: false,
}

const DocsCanvas: FC<DocsCanvasProps> = ({ children, height }) => {
  const { classes } = useDocsCanvasStyles({ height })
  return (
    <ThemeProvider
      theme={(outerTheme) =>
        createTheme(outerTheme, {
          components: {
            MuiModal: { defaultProps: modalDefaultProps },
            MuiPopover: { defaultProps: popoverDefaultProps },
          },
        })
      }
    >
      <div className={classes.canvas}>{children}</div>
    </ThemeProvider>
  )
}

export default DocsCanvas
