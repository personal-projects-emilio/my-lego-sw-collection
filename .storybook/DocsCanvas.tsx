import type { FC, PropsWithChildren } from 'react'

import { createTheme, ThemeProvider } from '@mui/material'
import { makeStyles } from 'tss-react/mui'

type DocsCanvasProps = PropsWithChildren<{
  height?: string
  isMobile?: boolean
}>

const mobileWidth = 375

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

const getMobileMediaQuery = (query: string): MediaQueryList => ({
  matches: [...query.matchAll(/\((min|max)-width:\s*([\d.]+)px\)/g)].every(
    ([, bound, width]) =>
      bound === 'min'
        ? mobileWidth >= Number(width)
        : mobileWidth <= Number(width)
  ),
  media: query,
  onchange: null,
  addListener: () => {},
  removeListener: () => {},
  addEventListener: () => {},
  removeEventListener: () => {},
  dispatchEvent: () => false,
})

const DocsCanvas: FC<DocsCanvasProps> = ({ children, height, isMobile }) => {
  const { classes } = useDocsCanvasStyles({ height })
  return (
    <ThemeProvider
      theme={(outerTheme) =>
        createTheme(outerTheme, {
          components: {
            MuiModal: { defaultProps: modalDefaultProps },
            MuiPopover: { defaultProps: popoverDefaultProps },
            ...(isMobile && {
              MuiUseMediaQuery: {
                defaultProps: { matchMedia: getMobileMediaQuery },
              },
            }),
          },
        })
      }
    >
      <div className={classes.canvas}>{children}</div>
    </ThemeProvider>
  )
}

export default DocsCanvas
