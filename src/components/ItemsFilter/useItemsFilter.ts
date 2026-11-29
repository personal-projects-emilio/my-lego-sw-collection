import {
  useCallback,
  useDeferredValue,
  useEffect,
  useMemo,
  useState,
} from 'react'

import { useNavigate, useSearch } from '@tanstack/react-router'
import type { IRowNode } from 'ag-grid-community'
import { useResaleSetsQuery } from 'api/resaleSets'
import { useTagsQuery } from 'api/tags'
import { useTimelineQuery } from 'api/timeline'
import { useCollection, useCollectionOptions } from 'hooks'
import { useAuth } from 'providers/AuthProvider'
import { useSnackbar } from 'providers/SnackbarProvider'
import type {
  ColumnFilterActions,
  FilterOption,
  FilterRequest,
  FilterSearch,
  ItemsFilter,
  ItemsFilterConfig,
  ListFilterField,
} from 'types/itemsFilter'
import {
  doesItemPass,
  emptyItemsFilter,
  filterFieldDefinitions,
  getActiveFields,
  getAppliedFilter,
  getConfigFields,
  getFilterOptions,
  getKnownSetIds,
  getOptionsByField,
  getRemovedValuesNotice,
  isListFilterField,
  parseFilterSearch,
  pickFilterSearch,
  removeInactiveDisabledFields,
  removeUnknownValues,
  toFilterSearch,
} from 'utils/itemsFilter'

import useFilterSync from './useFilterSync'

const noItems: never[] = []

const useItemsFilter = <Item>({
  config,
  items: pageItems,
}: {
  config: ItemsFilterConfig<Item>
  items?: Item[]
}) => {
  const items = pageItems ?? noItems
  const search: FilterSearch = useSearch({ strict: false })
  const navigate = useNavigate()
  const filterSearchKey = JSON.stringify(pickFilterSearch(search))
  const filterSearch = useMemo(
    (): FilterSearch => JSON.parse(filterSearchKey),
    [filterSearchKey]
  )
  const filter = useMemo(() => parseFilterSearch(filterSearch), [filterSearch])
  const [request, setRequest] = useState<FilterRequest>()

  const setFilterSearch = useCallback(
    (next: FilterSearch) =>
      void navigate({
        to: '.',
        search: (previous: FilterSearch) => ({ ...previous, ...next }),
        replace: true,
      }),
    [navigate]
  )
  const onChange = useCallback(
    (next: ItemsFilter) =>
      setFilterSearch(toFilterSearch(removeInactiveDisabledFields(next))),
    [setFilterSearch]
  )

  useFilterSync({ filterSearch, setFilterSearch })

  const fields = useMemo(() => getConfigFields(config), [config])
  const { q: searchText, ...fieldsSearch } = filterSearch
  const fieldsSearchKey = JSON.stringify(fieldsSearch)
  const quickFilterText = useDeferredValue(
    searchText === undefined ? '' : String(searchText)
  )
  const appliedFilter = useMemo(
    () => getAppliedFilter(parseFilterSearch(JSON.parse(fieldsSearchKey))),
    [fieldsSearchKey]
  )
  const appliedFields = getActiveFields({ fields, filter: appliedFilter })
  const appliedFieldsKey = appliedFields.join()

  const collectionOptions: Partial<Record<ListFilterField, FilterOption[]>> =
    useCollectionOptions()
  const mapFieldsToOptions = useMemo(() => {
    const pageOptions = getOptionsByField({ config, items })
    return Object.fromEntries(
      filterFieldDefinitions.flatMap(({ field }) =>
        isListFilterField(field)
          ? [
              [
                field,
                getFilterOptions({
                  getValues: (options: FilterOption[]) => options,
                  items: [
                    collectionOptions[field] ?? [],
                    pageOptions[field] ?? [],
                  ],
                }),
              ],
            ]
          : []
      )
    )
  }, [collectionOptions, config, items])

  const { setsList } = useCollection()
  const { data: tagsList } = useTagsQuery()
  const { data: timelineList } = useTimelineQuery()
  const { idToken } = useAuth()
  const showSnackbar = useSnackbar()
  const { data: resaleSetsList } = useResaleSetsQuery({
    isEnabled: filter.setId.length > 0,
  })
  const mapFieldsToKnownValues = useMemo(
    () =>
      setsList && pageItems && tagsList && timelineList
        ? {
            ...Object.fromEntries(
              Object.entries(mapFieldsToOptions).map(([field, options]) => [
                field,
                new Set(options.map(({ value }) => value)),
              ])
            ),
            setId: getKnownSetIds({
              isLoggedIn: !!idToken,
              resaleSetIds: resaleSetsList?.map(({ id }) => id),
              setIdOptions: mapFieldsToOptions.setId ?? [],
            }),
            tags: new Set(tagsList.map(({ id }) => id)),
            timeline: new Set(timelineList.map(({ id }) => id)),
          }
        : undefined,
    [
      idToken,
      mapFieldsToOptions,
      pageItems,
      resaleSetsList,
      setsList,
      tagsList,
      timelineList,
    ]
  )

  useEffect(() => {
    if (!mapFieldsToKnownValues) return
    const cleanedFilter = removeUnknownValues({
      filter,
      mapFieldsToKnownValues,
    })
    if (cleanedFilter === filter) return
    const notice = getRemovedValuesNotice({ filter, cleanedFilter })
    if (notice) showSnackbar({ message: notice, severity: 'warning' })
    void navigate({
      to: '.',
      search: (previous: FilterSearch) => ({
        ...previous,
        ...toFilterSearch(
          removeUnknownValues({
            filter: parseFilterSearch(previous),
            mapFieldsToKnownValues,
          })
        ),
      }),
      replace: true,
    })
  }, [filter, mapFieldsToKnownValues, navigate, showSnackbar])

  const isExternalFilterPresent = useCallback(
    () => appliedFieldsKey !== '',
    [appliedFieldsKey]
  )
  const doesExternalFilterPass = useCallback(
    ({ data }: IRowNode<Item>) =>
      !data || doesItemPass({ config, filter: appliedFilter, item: data }),
    [appliedFilter, config]
  )

  const columnFilter = useMemo(
    (): ColumnFilterActions => ({
      fields,
      isFieldFiltered: (field) => appliedFieldsKey.split(',').includes(field),
      openFieldFilter: setRequest,
    }),
    [appliedFieldsKey, fields]
  )

  return {
    barProps: {
      fields,
      filter,
      mapFieldsToOptions,
      onChange,
      request,
    },
    gridProps: {
      columnFilter,
      doesExternalFilterPass,
      isExternalFilterPresent,
      onReset: () => onChange(emptyItemsFilter),
      quickFilterText,
    },
  }
}

export default useItemsFilter
