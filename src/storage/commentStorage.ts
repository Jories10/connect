import type { LocalComment } from '../models/dataModels'
import { STORAGE_KEYS } from '../models/dataModels'
import {
  hasUniqueRecordIds,
  isIsoTimestamp,
  isRecord,
  isValidPostId,
  readCollection,
  writeCollection,
  type CollectionValidator,
} from './storageClient'

const isLocalCommentCollection: CollectionValidator<LocalComment> = (
  value,
): value is LocalComment[] =>
  Array.isArray(value) &&
  value.every(
    (comment) =>
      isRecord(comment) &&
      typeof comment.id === 'string' &&
      comment.id.length > 0 &&
      isValidPostId(comment.postId) &&
      typeof comment.name === 'string' &&
      typeof comment.email === 'string' &&
      typeof comment.body === 'string' &&
      comment.source === 'local' &&
      isIsoTimestamp(comment.createdAt),
  ) &&
  hasUniqueRecordIds(value)

export function readLocalComments(): LocalComment[] {
  return readCollection(STORAGE_KEYS.comments, isLocalCommentCollection)
}

export function writeLocalComments(comments: LocalComment[]): void {
  writeCollection(STORAGE_KEYS.comments, comments, isLocalCommentCollection)
}
