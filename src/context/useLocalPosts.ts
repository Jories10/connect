import { useContext } from 'react'
import {
  LocalPostsContext,
  type LocalPostsContextValue,
} from './LocalPostsContextValue'

export function useLocalPosts(): LocalPostsContextValue {
  const context = useContext(LocalPostsContext)
  if (context === undefined) {
    throw new Error('useLocalPosts must be used within LocalPostsProvider.')
  }
  return context
}
