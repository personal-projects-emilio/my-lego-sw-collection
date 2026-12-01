import { useMemo } from 'react'
import { PiLego } from 'react-icons/pi'

import type {
  ColDef,
  GetQuickFilterTextParams,
  ValueFormatterParams,
} from 'ag-grid-community'
import { useAgGridStyles } from 'components/dataDisplay/AgGridTable'
import {
  buildActionsColDef,
  buildFilterContext,
  buildTagsColDef,
  buildTimelineColDef,
  buildTotalContext,
  ExternalLinksCellRenderer,
  type ExternalLinksCellRenderProps,
  formatListValue,
  ItemActionsCellRenderer,
  ItemIdCellRenderer,
  type ItemIdCellRenderProps,
  numberColDef,
  OverflowTypographyCellRenderer,
  type SetActionsCellRendererProps,
} from 'components/dataDisplay/AgGridTable/column'
import { useTagsVocabulary, useTimeline } from 'hooks'
import sumBy from 'lodash/sumBy'
import { useAuth } from 'providers/AuthProvider'
import type { CollectionSet } from 'types/sets'
import { compareIds } from 'utils/array'
import {
  formatFrDate,
  formatFrEuroCurrency,
  formatFrNumber,
} from 'utils/format'
import { isSetRetired } from 'utils/lego'

import { SetMinifigsCellRenderer } from '../components'
import useSetsMutations from './useSetsMutations'

const priceColDefs = [
  { field: 'prices.bought', headerName: 'Bought' },
  { field: 'prices.marketValue', headerName: 'Market Value' },
  { field: 'prices.storeValue', headerName: 'Store Value' },
] as const satisfies ColDef<CollectionSet>[]

const useSetsColDefs = () => {
  const { classes: agGridClasses } = useAgGridStyles()
  const { deleteSet, isPending } = useSetsMutations()
  const { idToken } = useAuth()
  const tagsVocabulary = useTagsVocabulary()
  const timeline = useTimeline()
  return useMemo(
    () =>
      [
        {
          field: 'id',
          headerName: 'Id',
          initialPinned: 'left',
          cellDataType: 'text',
          comparator: compareIds,
          context: {
            ...buildTotalContext({ aggregation: 'count' }),
            ...buildFilterContext('setId'),
          },
          cellClass: [agGridClasses.flexAlignCenter, agGridClasses.gap1],
          cellRenderer: ItemIdCellRenderer,
          cellRendererParams: {
            icon: <PiLego />,
            variant: 'set',
          } satisfies ItemIdCellRenderProps,
          initialSort: 'asc',
          width: 120,
        },
        {
          field: 'name',
          headerName: 'Name',
          cellRenderer: OverflowTypographyCellRenderer,
          flex: 1,
          minWidth: 120,
        },
        {
          context: buildFilterContext('subtheme'),
          field: 'subtheme',
          headerName: 'Subtheme',
          cellRenderer: OverflowTypographyCellRenderer,
          flex: 1,
          minWidth: 120,
        },
        buildTimelineColDef<CollectionSet>(timeline),
        buildTagsColDef<CollectionSet>(tagsVocabulary),
        {
          cellDataType: 'number',
          field: 'releaseYear',
          headerName: 'Release',
          width: 80,
        },
        {
          field: 'exitDate',
          headerName: 'Exit date',
          cellDataType: 'dateString',
          valueFormatter: ({ value }) => formatFrDate(value),
          width: 130,
        },
        {
          colId: 'retired',
          context: buildFilterContext('retired'),
          headerName: 'Retired',
          cellDataType: 'boolean',
          valueGetter: ({ data }) => (data ? isSetRetired(data) : false),
          width: 110,
        },
        {
          ...numberColDef,
          field: 'content.partsQuantity',
          headerName: 'Parts Qty',
          context: buildTotalContext({ aggregation: 'sum' }),
          width: 100,
        },
        {
          field: 'content.minifigs',
          headerName: 'Minifigs',
          context: {
            ...buildTotalContext<CollectionSet>({
              aggregation: 'sum',
              getValue: ({ content }) =>
                sumBy(content.minifigs ?? [], 'quantity'),
              formatValue: formatFrNumber,
            }),
            ...buildFilterContext('minifigId'),
          },
          valueFormatter: ({
            value,
          }: ValueFormatterParams<
            CollectionSet,
            CollectionSet['content']['minifigs']
          >) =>
            formatListValue(
              value?.map(({ id, quantity }) => `${id}: ${quantity}`)
            ),
          cellClass: [agGridClasses.flexAlignCenter],
          cellRenderer: SetMinifigsCellRenderer,
          getQuickFilterText: ({
            data: {
              content: { minifigs },
            },
          }: GetQuickFilterTextParams<CollectionSet>) =>
            (minifigs ?? []).reduce(
              (quickFilterText, minifig) =>
                `${quickFilterText}, ${minifig.id}, ${minifig.characterName}`,
              ''
            ),
          width: 100,
        },
        ...priceColDefs.map((priceColDef): ColDef<CollectionSet> => ({
          ...priceColDef,
          context: {
            isExcluded: idToken === undefined,
            ...buildTotalContext({ aggregation: 'sum' }),
          },
          valueFormatter: ({ value }) => formatFrEuroCurrency(value),
          width: 100,
        })),
        {
          colId: 'externalLinks',
          field: 'id',
          headerName: 'Links',
          cellClass: [agGridClasses.flexAlignCenter, agGridClasses.gap1],
          cellRenderer: ExternalLinksCellRenderer,
          cellRendererParams: {
            variant: 'set',
          } satisfies ExternalLinksCellRenderProps,
          resizable: false,
          sortable: false,
          width: 100,
        },
        buildActionsColDef<CollectionSet>({
          field: 'id',
          cellClass: [agGridClasses.flexAlignCenter, agGridClasses.gap1],
          cellRenderer: ItemActionsCellRenderer,
          cellRendererParams: {
            deleteItem: deleteSet,
            isPending,
            variant: 'set',
          } satisfies SetActionsCellRendererProps,
          width: 140,
        }),
        {
          field: 'location',
          headerName: 'Location',
          cellRenderer: OverflowTypographyCellRenderer,
        },
        {
          field: 'note',
          headerName: 'Notes',
          cellRenderer: OverflowTypographyCellRenderer,
        },
        {
          ...numberColDef,
          field: 'ownedQuantity',
          headerName: 'Owned Quantity',
          context: {
            ...buildTotalContext({ aggregation: 'sum' }),
            ...buildFilterContext('owned'),
          },
          width: 100,
        },
        {
          field: 'content.bags',
          headerName: 'Bags',
          cellRenderer: 'agCheckboxCellRenderer',
          width: 100,
        },
        {
          field: 'content.box',
          headerName: 'Box',
          cellRenderer: 'agCheckboxCellRenderer',
          width: 100,
        },
        {
          field: 'content.notice',
          headerName: 'Notice',
          cellRenderer: 'agCheckboxCellRenderer',
          width: 100,
        },
      ] as const satisfies Array<ColDef<CollectionSet>>,
    [agGridClasses, deleteSet, idToken, isPending, tagsVocabulary, timeline]
  )
}

export default useSetsColDefs
