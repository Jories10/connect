import type { LocalPost } from '../models/dataModels'
import { DEMO_USER_ID, STORAGE_KEYS } from '../models/dataModels'
import {
  hasUniqueRecordIds,
  isIsoTimestamp,
  isRecord,
  readCollection,
  writeCollection,
  type CollectionValidator,
} from './storageClient'

const isLocalPostCollection: CollectionValidator<LocalPost> = (
  value,
): value is LocalPost[] =>
  Array.isArray(value) &&
  value.every(
    (post) =>
      isRecord(post) &&
      typeof post.id === 'string' &&
      post.id.length > 0 &&
      post.userId === DEMO_USER_ID &&
      typeof post.title === 'string' &&
      typeof post.body === 'string' &&
      post.source === 'local' &&
      isIsoTimestamp(post.createdAt),
  ) &&
  hasUniqueRecordIds(value)

export function readLocalPosts(): LocalPost[] {
  return readCollection(STORAGE_KEYS.posts, isLocalPostCollection)
}

export function writeLocalPosts(posts: LocalPost[]): void {
  writeCollection(STORAGE_KEYS.posts, posts, isLocalPostCollection)
}
