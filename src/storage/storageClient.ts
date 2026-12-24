export type CollectionValidator<T> = (value: unknown) => value is T[]

export class StorageCollectionError extends Error {
  readonly key: string

  constructor(key: string, message: string, cause?: unknown) {
    super(message, { cause })
    this.name = new.target.name
    this.key = key
  }
}

export class StorageAccessError extends StorageCollectionError {
  constructor(key: string, operation: 'read' | 'write', cause: unknown) {
    super(key, `Unable to ${operation} local storage for "${key}".`, cause)
  }
}

export class StorageParseError extends StorageCollectionError {
  constructor(key: string, cause: unknown) {
    super(key, `Stored data for "${key}" is not valid JSON.`, cause)
  }
}

export class StorageValidationError extends StorageCollectionError {
  constructor(key: string) {
    super(key, `Stored data for "${key}" has an invalid shape.`)
  }
}

export class StorageSerializationError extends StorageCollectionError {
  constructor(key: string, cause: unknown) {
    super(key, `Unable to serialize data for "${key}".`, cause)
  }
}

export class StorageWriteError extends StorageCollectionError {
  constructor(key: string, cause: unknown) {
    super(key, `Unable to persist data for "${key}".`, cause)
  }
}

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

export function hasUniqueRecordIds(collection: readonly unknown[]): boolean {
  const ids = new Set<string>()
  for (const item of collection) {
    if (!isRecord(item) || typeof item.id !== 'string' || ids.has(item.id)) {
      return false
    }
    ids.add(item.id)
  }
  return true
}

export function isValidPostId(value: unknown): value is number | string {
  return (
    (typeof value === 'number' &&
      Number.isSafeInteger(value) &&
      value > 0) ||
    (typeof value === 'string' && value.length > 0)
  )
}

export function isIsoTimestamp(value: unknown): value is string {
  if (typeof value !== 'string') {
    return false
  }

  const timestampPattern =
    /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/
  if (!timestampPattern.test(value)) {
    return false
  }

  try {
    return new Date(value).toISOString() === value
  } catch {
    return false
  }
}

function getStorage(key: string, operation: 'read' | 'write'): Storage {
  try {
    if (typeof window === 'undefined') {
      throw new Error('Browser local storage is unavailable.')
    }
    return window.localStorage
  } catch (cause) {
    throw new StorageAccessError(key, operation, cause)
  }
}

export function readCollection<T>(
  key: string,
  isValidCollection: CollectionValidator<T>,
): T[] {
  const storage = getStorage(key, 'read')
  let serialized: string | null

  try {
    serialized = storage.getItem(key)
  } catch (cause) {
    throw new StorageAccessError(key, 'read', cause)
  }

  if (serialized === null) {
    return []
  }

  let value: unknown;

  try {
    value = JSON.parse(serialized)
  } catch (cause) {
    throw new StorageParseError(key, cause)
  }

  if (!isValidCollection(value)) {
    throw new StorageValidationError(key)
  }

  return value
}

export function writeCollection<T>(
  key: string,
  collection: T[],
  isValidCollection: CollectionValidator<T>,
): void {
  if (!isValidCollection(collection)) {
    throw new StorageValidationError(key)
  }

  let serialized: string;
  try {
    serialized = JSON.stringify(collection)
  } catch (cause) {
    throw new StorageSerializationError(key, cause)
  }

  const storage = getStorage(key, 'write')
  try {
    storage.setItem(key, serialized)
  } catch (cause) {
    throw new StorageWriteError(key, cause)
  }
}
