import { makeStyles } from 'tss-react/mui'

import { gridColors } from '../table/gridColors'

export default makeStyles({ name: 'ColumnChooser' })((theme) => ({
  toolbar: {
    alignItems: 'center',
    display: 'flex',
    marginLeft: theme.spacing(-1.5),
  },
  search: {
    display: 'flex',
    flex: 1,
    '& .MuiTextField-root': {
      flex: 1,
    },
  },
  subheader: {
    color: theme.palette.text.secondary,
    display: 'block',
    padding: theme.spacing(1, 1, 0.5),
  },
  list: {
    listStyle: 'none',
    margin: 0,
    padding: 0,
  },
  row: {
    alignItems: 'center',
    borderRadius: theme.shape.borderRadius,
    display: 'flex',
    gap: theme.spacing(0.5),
    minHeight: 36,
    '&[data-dragging]': {
      backgroundColor: gridColors.chrome,
      boxShadow: theme.shadows[4],
      outline: `1px solid ${theme.palette.primary.main}`,
      position: 'relative',
      zIndex: 1,
    },
  },
  handle: {
    borderRadius: '50%',
    boxSizing: 'content-box',
    color: theme.palette.action.active,
    cursor: 'grab',
    display: 'inline-flex',
    flexShrink: 0,
    fontSize: theme.typography.pxToRem(18),
    padding: 5,
    touchAction: 'none',
    '&:hover:not([data-disabled])': {
      backgroundColor: theme.palette.action.hover,
    },
    '&:focus-visible': {
      outline: `2px solid ${theme.palette.primary.main}`,
    },
    '&[data-disabled]': {
      cursor: 'default',
      opacity: theme.palette.action.disabledOpacity,
    },
  },
  checkboxLabel: {
    flex: 1,
    marginRight: 0,
    minWidth: 0,
    '& .MuiFormControlLabel-label': {
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap',
    },
  },
}))
