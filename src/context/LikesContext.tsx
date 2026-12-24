import { useCallback, useMemo, type ReactNode } from 'react'
import type { PostId } from '../models/dataModels'
import { readLikeIds, writeLikeIds } from '../storage/likeStorage'
import { usePersistedCollection } from './usePersistedCollection'
import { LikesContext, type LikesContextValue } from './LikesContextValue'

interface LikesProviderProps {
  children: ReactNode
}

export function LikesProvider({ children }: LikesProviderProps) {
  const { collection, initializationError, updateCollection } =
    usePersistedCollection(readLikeIds, writeLikeIds)

  const isLiked = useCallback(
    (postId: PostId) =>
      collection === null ? null : collection.includes(postId),
    [collection],
  )

  const likePost = useCallback(
    (postId: PostId) => {
      updateCollection((currentLikes) =>
        currentLikes.includes(postId)
          ? currentLikes
          : [...currentLikes, postId],
      )
    },
    [updateCollection],
  )

  const unlikePost = useCallback(
    (postId: PostId) => {
      updateCollection((currentLikes) => {
        if (!currentLikes.includes(postId)) {
          return currentLikes
        }
        return currentLikes.filter((likedId) => likedId !== postId)
      })
    },
    [updateCollection],
  )

  const value = useMemo<LikesContextValue>(
    () => ({
      likedPostIds: collection,
      initializationError,
      isLiked,
      likePost,
      unlikePost,
    }),
    [collection, initializationError, isLiked, likePost, unlikePost],
  )

  return <LikesContext.Provider value={value}>{children}</LikesContext.Provider>
}
