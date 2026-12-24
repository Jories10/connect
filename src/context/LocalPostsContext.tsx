import { useCallback, useMemo, type ReactNode } from 'react'
import type { LocalPost } from '../models/dataModels'
import { readLocalPosts, writeLocalPosts } from '../storage/postStorage'
import { usePersistedCollection } from './usePersistedCollection'
import {
  LocalPostsContext,
  type LocalPostsContextValue,
} from './LocalPostsContextValue'

interface LocalPostsProviderProps {
  children: ReactNode
}

export function LocalPostsProvider({
  children,
}: LocalPostsProviderProps) {
  const { collection, initializationError, updateCollection } =
    usePersistedCollection(readLocalPosts, writeLocalPosts)

  const addPost = useCallback(
    (post: LocalPost) => {
      updateCollection((currentPosts) => [...currentPosts, post])
    },
    [updateCollection],
  )

  const value = useMemo<LocalPostsContextValue>(
    () => ({
      posts: collection,
      initializationError,
      addPost,
    }),
    [collection, initializationError, addPost],
  )

  return (
    <LocalPostsContext.Provider value={value}>
      {children}
    </LocalPostsContext.Provider>
  )
}
