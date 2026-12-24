import { useCallback, useMemo, type ReactNode } from 'react'
import type { LocalComment } from '../models/dataModels'
import {
  readLocalComments,
  writeLocalComments,
} from '../storage/commentStorage'
import { usePersistedCollection } from './usePersistedCollection'
import {
  LocalCommentsContext,
  type LocalCommentsContextValue,
} from './LocalCommentsContextValue'

interface LocalCommentsProviderProps {
  children: ReactNode
}

export function LocalCommentsProvider({
  children,
}: LocalCommentsProviderProps) {
  const { collection, initializationError, updateCollection } =
    usePersistedCollection(readLocalComments, writeLocalComments)

  const addComment = useCallback(
    (comment: LocalComment) => {
      updateCollection((currentComments) => [...currentComments, comment])
    },
    [updateCollection],
  )

  const value = useMemo<LocalCommentsContextValue>(
    () => ({
      comments: collection,
      initializationError,
      addComment,
    }),
    [collection, initializationError, addComment],
  )

  return (
    <LocalCommentsContext.Provider value={value}>
      {children}
    </LocalCommentsContext.Provider>
  )
}
