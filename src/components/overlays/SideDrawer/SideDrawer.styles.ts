import { gridColors } from 'components/dataDisplay/AgGridTable/table/gridColors'
import { makeStyles } from 'tss-react/mui'

export default makeStyles({ name: 'SideDrawer' })((theme) => ({
  drawer: {
    zIndex: theme.zIndex.modal,
  },
  paper: {
    display: 'flex',
    flexDirection: 'column',
    maxWidth: '100vw',
    outline: 'none',
  },
  docked: {
    backgroundColor: gridColors.chrome,
    borderLeft: `1px solid ${gridColors.border}`,
    display: 'flex',
    flexDirection: 'column',
    flexShrink: 0,
    maxWidth: '50vw',
    minHeight: 0,
    position: 'relative',
    '&[data-anchor="left"]': {
      borderLeft: 'none',
      borderRight: `1px solid ${gridColors.border}`,
    },
  },
  resizeHandle: {
    bottom: 0,
    cursor: 'col-resize',
    left: 0,
    position: 'absolute',
    top: 0,
    touchAction: 'none',
    width: 6,
    zIndex: 1,
    '&:hover, &:focus-visible, &:active': {
      backgroundColor: theme.palette.primary.main,
      outline: 'none',
    },
    '&[data-anchor="left"]': {
      left: 'auto',
      right: 0,
    },
  },
  header: {
    borderBottom: `1px solid ${theme.palette.divider}`,
    display: 'grid',
    gap: theme.spacing(1),
    padding: theme.spacing(1, 1, 1, 2),
  },
  titleRow: {
    alignItems: 'center',
    display: 'flex',
    gap: theme.spacing(1),
  },
  title: {
    flex: 1,
  },
  content: {
    flex: 1,
    minHeight: 0,
    overflowX: 'hidden',
    overflowY: 'auto',
    padding: theme.spacing(1),
  },
  footer: {
    alignItems: 'center',
    borderTop: `1px solid ${theme.palette.divider}`,
    display: 'flex',
    flexWrap: 'wrap',
    gap: theme.spacing(1),
    padding: theme.spacing(1, 2),
    '& > .MuiAlert-root': {
      flexBasis: '100%',
    },
  },
}))
