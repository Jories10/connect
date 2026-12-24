import { useCallback, useRef, useState } from 'react'

interface CollectionState<T> {
  collection: T[] | null
  initializationError: Error | null
}

interface PersistedCollection<T> extends CollectionState<T> {
  updateCollection: (update: (current: T[]) => T[]) => void
}

function initializeCollection<T>(
  read: () => T[],
): CollectionState<T> {
  try {
    return { collection: read(), initializationError: null }
  } catch (error) {
    return {
      collection: null,
      initializationError:
        error instanceof Error ? error : new Error(String(error)),
    }
  }
}

export function usePersistedCollection<T>(
  read: () => T[],
  write: (collection: T[]) => void,
): PersistedCollection<T> {
  const [state, setState] = useState(() => initializeCollection(read))
  const stateRef = useRef(state)

  const updateCollection = useCallback(
    (update: (current: T[]) => T[]) => {
      const currentState = stateRef.current
      if (currentState.initializationError) {
        throw currentState.initializationError
      }
      if (currentState.collection === null) {
        throw new Error('The persisted collection is unavailable.')
      }

      const nextCollection = update(currentState.collection)
      if (nextCollection === currentState.collection) {
        return
      }

      write(nextCollection)
      const nextState = {
        collection: nextCollection,
        initializationError: null,
      }
      stateRef.current = nextState
      setState(nextState)
    },
    [write],
  )

  return {
    collection: state.collection,
    initializationError: state.initializationError,
    updateCollection,
  }
}
