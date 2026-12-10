import { useCallback, useState } from 'react'

import useVocabularyMutations, {
  tagsVocabularyConfig,
} from 'hooks/useVocabularyMutations'
import { isEqual } from 'lodash'
import { useSnackbar } from 'providers/SnackbarProvider'
import { type TagsState, undoTagEdit } from 'utils/tags'

import { type Run, saveError } from './tagTree'

type HistoryEntry = { description: string; before: TagsState; after: TagsState }

const useTagEdits = () => {
  const { state, apply, isPending } =
    useVocabularyMutations(tagsVocabularyConfig)
  const showSnackbar = useSnackbar()
  const [history, setHistory] = useState<HistoryEntry[]>([])
  const lastEdit = history[history.length - 1]

  const run: Run = useCallback(
    (edit, description) => {
      if (!edit || !state) return
      if ('refused' in edit) {
        showSnackbar({ message: edit.refused, severity: 'warning' })
        return
      }
      if (isPending) {
        showSnackbar({
          message: 'Wait for the previous change to be saved',
          severity: 'info',
        })
        return
      }
      if (
        edit.state.setsList === state.setsList &&
        edit.state.minifigsList === state.minifigsList &&
        isEqual(edit.state.tagsList, state.tagsList)
      )
        return
      const before = state
      apply(edit.state)
        .then(() =>
          setHistory((entries) => [
            ...entries,
            { description, before, after: edit.state },
          ])
        )
        .catch((cause) =>
          showSnackbar({
            message: saveError('The change could not be saved')(cause),
          })
        )
    },
    [state, isPending, apply, showSnackbar]
  )

  const undo = () => {
    if (!state || !lastEdit || isPending) return
    apply(undoTagEdit({ current: state, ...lastEdit }))
      .then(() => setHistory((entries) => entries.slice(0, -1)))
      .catch((cause) =>
        showSnackbar({
          message: saveError('The undo could not be saved')(cause),
        })
      )
  }

  return { state, isPending, run, lastEdit, undo }
}

export default useTagEdits
