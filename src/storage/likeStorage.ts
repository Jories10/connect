import type { LikeIds } from '../models/dataModels'
import { STORAGE_KEYS } from '../models/dataModels'
import {
  isValidPostId,
  readCollection,
  writeCollection,
  type CollectionValidator,
} from './storageClient'

const isLikeIdCollection: CollectionValidator<LikeIds[number]> = (
  value,
): value is LikeIds =>
  Array.isArray(value) &&
  value.every(isValidPostId) &&
  new Set(value).size === value.length

export function readLikeIds(): LikeIds {
  return readCollection(STORAGE_KEYS.likes, isLikeIdCollection)
}

export function writeLikeIds(likeIds: LikeIds): void {
  writeCollection(STORAGE_KEYS.likes, likeIds, isLikeIdCollection)
}
