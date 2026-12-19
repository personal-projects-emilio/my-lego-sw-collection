import type { FC } from 'react'

import { Skeleton } from '@mui/material'
import { Outlet } from '@tanstack/react-router'
import {
  AgGridTable,
  getItemRowId,
} from 'components/dataDisplay/AgGridTable/table'
import {
  ItemsFilterBar,
  useItemsFilter,
} from 'components/inputs/ItemsFilterBar'
import ModuleHeader from 'components/layout/ModuleHeader/ModuleHeader'
import { useCollection } from 'hooks'

import { useSetsColDefs } from './hooks'
import { defaultSetsColumnDefs } from './Sets.constants'
import { setsFilterConfig } from './setsFilterConfig'

const Sets: FC = () => {
  const { setsList, isLoading } = useCollection()
  const setsColumnDefs = useSetsColDefs()
  const itemsFilter = useItemsFilter({
    config: setsFilterConfig,
    items: setsList,
  })

  if (isLoading)
    return <Skeleton variant="rectangular" height="calc(100vh - 48px)" />

  return (
    <>
      <ModuleHeader addLabel="Add set" addTo="/sets/add">
        <ItemsFilterBar {...itemsFilter.barProps} />
      </ModuleHeader>
      <AgGridTable
        columnLayoutId="sets"
        label="Sets"
        columnDefs={setsColumnDefs}
        defaultColDef={defaultSetsColumnDefs}
        getRowId={getItemRowId}
        {...itemsFilter.gridProps}
        rowData={setsList}
      />
      <Outlet />
    </>
  )
}

export default Sets
