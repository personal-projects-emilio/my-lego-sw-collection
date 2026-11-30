import type { ColDef } from 'ag-grid-community'
import { TagsDrawerButton } from 'components/overlays/TagsDrawer'
import type { TaggedItem, TagId } from 'types/tags'
import type { TagsVocabulary } from 'utils/tags'

import type { ColumnHeaderParams } from '../header'
import { buildFilterContext } from './buildFilterContext'
import TagsCellRenderer from './TagsCellRenderer'

export const buildTagsColDef = <TData extends TaggedItem>(
  tagsVocabulary: TagsVocabulary
): ColDef<TData, TagId[]> => ({
  cellRenderer: TagsCellRenderer,
  colId: 'tags',
  context: buildFilterContext('tags'),
  comparator: (a, b) =>
    tagsVocabulary
      .getGroupedLabel(a ?? [])
      .localeCompare(tagsVocabulary.getGroupedLabel(b ?? [])),
  valueGetter: ({ data }) => data?.effectiveTags,
  headerName: 'Tags',
  headerComponentParams: {
    labelAdornment: TagsDrawerButton,
  } satisfies ColumnHeaderParams,
  flex: 2,
  getQuickFilterText: ({ value }) =>
    (value ?? []).map(tagsVocabulary.getLabel).join(', '),
  minWidth: 160,
  valueFormatter: ({ value }) => tagsVocabulary.getGroupedLabel(value ?? []),
})
