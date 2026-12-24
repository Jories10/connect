import { useContext } from 'react'
import {
  LocalCommentsContext,
  type LocalCommentsContextValue,
} from './LocalCommentsContextValue'

export function useLocalComments(): LocalCommentsContextValue {
  const context = useContext(LocalCommentsContext)
  if (context === undefined) {
    throw new Error(
      'useLocalComments must be used within LocalCommentsProvider.',
    )
  }
  return context
}
