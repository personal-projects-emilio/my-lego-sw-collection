import type { GetRowIdParams } from 'ag-grid-community'

export const getItemRowId = <Item extends { id: number | string }>({
  data,
}: GetRowIdParams<Item>) => String(data.id)
