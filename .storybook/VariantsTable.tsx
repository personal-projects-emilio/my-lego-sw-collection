import type { FC, ReactNode } from 'react'

import { makeStyles } from 'tss-react/mui'

type VariantsTableProps = {
  columns: string[]
  rows: { label: string; cells: ReactNode[] }[]
  cellWidth?: number
}

const useVariantsTableStyles = makeStyles<{ cellWidth?: number }>({
  name: 'VariantsTable',
})((theme, { cellWidth }) => ({
  table: { borderSpacing: theme.spacing(3, 1.5) },
  cell: { maxWidth: cellWidth, minWidth: cellWidth },
  header: {
    color: theme.palette.text.secondary,
    fontSize: theme.typography.caption.fontSize,
    fontWeight: 'normal',
    textAlign: 'left',
  },
}))

const VariantsTable: FC<VariantsTableProps> = ({
  columns,
  rows,
  cellWidth,
}) => {
  const { classes } = useVariantsTableStyles({ cellWidth })
  return (
    <table className={classes.table}>
      <thead>
        <tr>
          <td />
          {columns.map((column) => (
            <th key={column} className={classes.header} scope="col">
              {column}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(({ label, cells }) => (
          <tr key={label}>
            <th className={classes.header} scope="row">
              {label}
            </th>
            {cells.map((cell, index) => (
              <td key={columns[index]} className={classes.cell}>
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default VariantsTable
