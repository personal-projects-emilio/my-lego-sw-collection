import { type FC, type PropsWithChildren, type ReactNode, useId } from 'react'
import { MdClose } from 'react-icons/md'

import { Drawer, IconButton, Typography } from '@mui/material'
import { useDrawerWidth } from 'hooks'

import useSideDrawerStyles from './SideDrawer.styles'

type SideDrawerProps = PropsWithChildren<{
  actions?: ReactNode
  anchor?: 'left' | 'right'
  initialWidth: number
  footer?: ReactNode
  id?: string
  isCloseDisabled?: boolean
  isDocked?: boolean
  isOpen?: boolean
  maxWidth?: number
  minWidth: number
  onClose: () => void
  storageKey: string
  subheader?: ReactNode
  title: string
}>

const SideDrawer: FC<SideDrawerProps> = ({
  actions,
  anchor = 'right',
  children,
  initialWidth,
  footer,
  id,
  isCloseDisabled,
  isDocked,
  isOpen = true,
  maxWidth,
  minWidth,
  onClose,
  storageKey,
  subheader,
  title,
}) => {
  const { classes } = useSideDrawerStyles()
  const titleId = useId()
  const { width, handleProps } = useDrawerWidth({
    anchor,
    storageKey,
    initialWidth,
    minWidth,
    maxWidth,
  })
  const close = () => {
    if (!isCloseDisabled) onClose()
  }

  const frame = (
    <>
      <div
        className={classes.resizeHandle}
        data-anchor={anchor}
        {...handleProps}
      />
      <header className={classes.header}>
        <div className={classes.titleRow}>
          <Typography
            className={classes.title}
            component="h2"
            id={titleId}
            variant="h6"
          >
            {title}
          </Typography>
          {actions}
          <IconButton
            aria-label="Close"
            disabled={isCloseDisabled}
            onClick={close}
          >
            <MdClose />
          </IconButton>
        </div>
        {subheader}
      </header>
      <div className={classes.content}>{children}</div>
      {footer && <footer className={classes.footer}>{footer}</footer>}
    </>
  )

  if (isDocked)
    return (
      <aside
        aria-labelledby={titleId}
        className={classes.docked}
        data-anchor={anchor}
        id={id}
        style={{ width }}
      >
        {frame}
      </aside>
    )

  return (
    <Drawer
      anchor={anchor}
      className={classes.drawer}
      onClose={close}
      open={isOpen}
      slotProps={{
        paper: {
          'aria-labelledby': titleId,
          className: classes.paper,
          id,
          role: 'dialog',
          style: { width },
        },
      }}
    >
      {frame}
    </Drawer>
  )
}

export default SideDrawer
