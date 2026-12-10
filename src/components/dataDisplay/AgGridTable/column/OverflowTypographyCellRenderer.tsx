import type { CustomCellRendererProps } from 'ag-grid-react'
import OverflowTypography from 'components/dataDisplay/OverflowTypography'
import { makeStyles } from 'tss-react/mui'
import { isNotNullOrUndefined } from 'utils/typescript'

const useOverflowTypographyCellRendererStyles = makeStyles({
  name: 'OverflowTypographyCellRenderer',
})(() => ({
  typography: {
    position: 'relative',
    top: '50%',
    transform: 'translateY(-50%)',
  },
}))

const OverflowTypographyCellRenderer = ({
  value,
  valueFormatted,
}: CustomCellRendererProps) => {
  const { classes } = useOverflowTypographyCellRendererStyles()
  if (!isNotNullOrUndefined(value) && !isNotNullOrUndefined(valueFormatted))
    return null

  return (
    <OverflowTypography className={classes.typography} variant="body2">
      {valueFormatted ?? value}
    </OverflowTypography>
  )
}

export default OverflowTypographyCellRenderer
