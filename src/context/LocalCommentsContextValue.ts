import { createContext } from 'react'
import type { LocalComment } from '../models/dataModels'

export interface LocalCommentsContextValue {
  /** Null means initialization failed; check initializationError. */
  comments: LocalComment[] | null
  initializationError: Error | null
  /** Persists the comment before making it visible in shared state. */
  addComment: (comment: LocalComment) => void
}

export const LocalCommentsContext = createContext<
  LocalCommentsContextValue | undefined
>(undefined)
