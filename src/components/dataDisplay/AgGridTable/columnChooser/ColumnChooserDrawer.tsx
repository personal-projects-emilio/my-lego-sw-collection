import { useState } from 'react'
import { MdRestartAlt } from 'react-icons/md'

import { Button, Checkbox, type Theme, useMediaQuery } from '@mui/material'
import type { GridApi } from 'ag-grid-community'
import SearchField from 'components/inputs/SearchField'
import SideDrawer from 'components/overlays/SideDrawer'
import { getToggleableColIds, toShowAllState } from 'utils/columnLayout'

import useColumnChooserStyles from './ColumnChooser.styles'
import ColumnChooserList from './ColumnChooserList'
import useChooserColumns from './useChooserColumns'

type ColumnChooserDrawerProps<TData> = {
  api: GridApi<TData>
  id: string
  onClose: () => void
  onReset: () => void
}

const ColumnChooserDrawer = <TData,>({
  api,
  id,
  onClose,
  onReset,
}: ColumnChooserDrawerProps<TData>) => {
  const { classes } = useColumnChooserStyles()
  const isWide = useMediaQuery<Theme>((theme) => theme.breakpoints.up('md'))
  const [search, setSearch] = useState('')
  const columns = useChooserColumns(api)
  const showAll = toShowAllState(columns)

  return (
    <SideDrawer
      initialWidth={320}
      footer={
        <Button color="error" onClick={onReset} startIcon={<MdRestartAlt />}>
          Reset columns
        </Button>
      }
      id={id}
      isDocked={isWide}
      maxWidth={isWide ? window.innerWidth / 2 : undefined}
      minWidth={240}
      onClose={onClose}
      storageKey="columnChooserWidth"
      subheader={
        <div className={classes.toolbar}>
          <Checkbox
            checked={showAll === 'checked'}
            indeterminate={showAll === 'indeterminate'}
            onChange={() =>
              api.setColumnsVisible(
                getToggleableColIds(columns),
                showAll !== 'checked'
              )
            }
            size="small"
            slotProps={{
              input: {
                'aria-label': 'Show all columns',
                ref: (input: HTMLInputElement | null) => {
                  if (input) input.indeterminate = showAll === 'indeterminate'
                },
              },
            }}
          />
          <search className={classes.search}>
            <SearchField
              label="Search columns"
              onChange={setSearch}
              value={search}
            />
          </search>
        </div>
      }
      title="Columns"
    >
      <ColumnChooserList api={api} columns={columns} search={search} />
    </SideDrawer>
  )
}

export default ColumnChooserDrawer
