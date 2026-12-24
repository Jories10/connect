import { createContext } from 'react'
import type { LocalPost } from '../models/dataModels'

export interface LocalPostsContextValue {
  /** Null means initialization failed; check initializationError. */
  posts: LocalPost[] | null
  initializationError: Error | null
  /** Persists the post before making it visible in shared state. */
  addPost: (post: LocalPost) => void
}

export const LocalPostsContext = createContext<
  LocalPostsContextValue | undefined
>(undefined)
