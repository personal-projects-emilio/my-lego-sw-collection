import { type FC, useMemo } from 'react'

import { Skeleton } from '@mui/material'
import { Navigate, Outlet } from '@tanstack/react-router'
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
import { defaultMinifigsColumnDefs } from 'pages/Minifigs/Minifigs.constants'
import { useAuth } from 'providers/AuthProvider'

import { looseMinifigsFilterConfig } from './looseMinifigsFilterConfig'
import useLooseMinifigsColDefs from './useLooseMinifigsColDefs'

const LooseMinifigs: FC = () => {
  const { isOwner } = useAuth()
  const { minifigsList, isLoading } = useCollection()
  const columnDefs = useLooseMinifigsColDefs()

  const looseMinifigs = useMemo(
    () => minifigsList?.filter(({ owned }) => owned.loose.quantity > 0),
    [minifigsList]
  )

  const itemsFilter = useItemsFilter({
    config: looseMinifigsFilterConfig,
    items: looseMinifigs,
  })

  if (!isOwner) return <Navigate to="/minifigs" />

  if (isLoading)
    return <Skeleton variant="rectangular" height="calc(100vh - 48px)" />

  return (
    <>
      <ModuleHeader addLabel="Add loose minifig" addTo="/loose-minifigs/add">
        <ItemsFilterBar {...itemsFilter.barProps} />
      </ModuleHeader>
      <AgGridTable
        columnLayoutId="looseMinifigs"
        label="Loose minifigs"
        columnDefs={columnDefs}
        defaultColDef={defaultMinifigsColumnDefs}
        getRowId={getItemRowId}
        {...itemsFilter.gridProps}
        rowData={looseMinifigs}
      />
      <Outlet />
    </>
  )
}

export default LooseMinifigs
