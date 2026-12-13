import {
  AllCommunityModule,
  colorSchemeDark,
  ModuleRegistry,
  themeMaterial,
} from 'ag-grid-community'
import { AgGridReact, type AgGridReactProps } from 'ag-grid-react'
import type { ColumnLayoutId } from 'types/columnLayout'
import type { ColumnFilterActions } from 'types/itemsFilter'
import type { GetTotalRow } from 'types/totalRow'

import useAgGridTableStyles from './AgGridTable.styles'
import ColumnLayoutGrid from './ColumnLayoutGrid'
import { gridColors } from './gridColors'

ModuleRegistry.registerModules([AllCommunityModule])

const theme = themeMaterial.withPart(colorSchemeDark).withParams({
  borderColor: gridColors.border,
  cellHorizontalPadding: { calc: 'spacing * 2' },
  headerBackgroundColor: gridColors.chrome,
  wrapperBorder: false,
})

type AgGridTableProps<TData> = AgGridReactProps<TData> & {
  className?: string
  columnFilter?: ColumnFilterActions
  columnLayoutId?: ColumnLayoutId
  getTotalRow?: GetTotalRow<TData>
  label?: string
  onReset?: () => void
}

const AgGridTable = <TData,>({
  className,
  columnFilter,
  columnLayoutId,
  getTotalRow,
  label,
  onReset,
  ...props
}: AgGridTableProps<TData>) => {
  const { classes } = useAgGridTableStyles(undefined, {
    props: { classes: { container: className, layout: className } },
  })

  if (columnLayoutId)
    return (
      <ColumnLayoutGrid
        className={classes.layout}
        columnFilter={columnFilter}
        columnLayoutId={columnLayoutId}
        getTotalRow={getTotalRow}
        label={label}
        onReset={onReset}
        theme={theme}
        {...props}
      />
    )

  return (
    <section aria-label={label} className={classes.container}>
      <AgGridReact theme={theme} {...props} />
    </section>
  )
}

export default AgGridTable
