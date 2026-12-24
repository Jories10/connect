import { useContext } from 'react'
import { LikesContext, type LikesContextValue } from './LikesContextValue'

export function useLikes(): LikesContextValue {
  const context = useContext(LikesContext)
  if (context === undefined) {
    throw new Error('useLikes must be used within LikesProvider.')
  }
  return context
}
