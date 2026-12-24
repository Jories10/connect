import { createContext } from 'react'
import type { LikeIds, PostId } from '../models/dataModels'

export interface LikesContextValue {
  /** Null means initialization failed; check initializationError. */
  likedPostIds: LikeIds | null
  initializationError: Error | null
  /** Returns null until initialization succeeds; then reports liked/unliked. */
  isLiked: (postId: PostId) => boolean | null
  likePost: (postId: PostId) => void
  unlikePost: (postId: PostId) => void
}

export const LikesContext = createContext<LikesContextValue | undefined>(
  undefined,
)
