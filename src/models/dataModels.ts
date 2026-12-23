/**
 * JSONPlaceholder users, posts, and comments keep their API response shapes
 * and are fetched rather than persisted. Only locally created posts and
 * comments belong in local storage, along with an array of liked post IDs.
 *
 * Missing storage keys represent empty collections. A storage implementation
 * should report malformed JSON, invalid shapes, and unsupported legacy
 * formats rather than silently treating them as valid data or overwriting
 * them. No storage version is defined because there is no prior format to
 * migrate. Persist local records unchanged so their UUIDs and timestamps stay
 * stable across reloads.
 *
 * Relationships are references: user -> posts via post.userId and post ->
 * comments via comment.postId. Likes contain post IDs only. Local records do
 * not embed complete user or post objects.
 */

export interface UserAddress {
  street: string;
  suite: string;
  city: string;
  zipcode: string;
  geo: {
    lat: string;
    lng: string;
  };
}

export interface UserCompany {
  name: string;
  catchPhrase: string;
  bs: string;
}

/** JSONPlaceholder user response shape. */
export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  address: UserAddress;
  phone: string;
  website: string;
  company: UserCompany;
}

/** JSONPlaceholder post response shape; API records remain untransformed. */
export interface ApiPost {
  userId: number;
  id: number;
  title: string;
  body: string;
}

/** A post created locally; userId references the seeded demo user. */
export interface LocalPost {
  id: string;
  userId: number;
  title: string;
  body: string;
  source: 'local';
  createdAt: string;
}

export type Post = ApiPost | LocalPost;
export type PostId = ApiPost['id'] | LocalPost['id'];

/** Narrow a post using the local-record discriminator. */
export function isLocalPost(post: Post): post is LocalPost {
  return 'source' in post && post.source === 'local';
}

/** JSONPlaceholder comment response shape. */
export interface ApiComment {
  postId: number;
  id: number;
  name: string;
  email: string;
  body: string;
}

/** A local comment references either an API post or a locally created post. */
export interface LocalComment {
  id: string;
  postId: PostId;
  name: string;
  email: string;
  body: string;
  source: 'local';
  createdAt: string;
}

export type Comment = ApiComment | LocalComment;

/** Narrow a comment using the local-record discriminator. */
export function isLocalComment(comment: Comment): comment is LocalComment {
  return 'source' in comment && comment.source === 'local';
}

/** Likes store IDs, never post objects; presence means liked, absence unliked. */
export type LikeIds = PostId[];

/**
 * Aggregate of the persisted collections, not the value stored under one
 * individual localStorage key.
 */
export interface PersistedData {
  posts: LocalPost[];
  comments: LocalComment[];
  likes: LikeIds;
}

export const STORAGE_KEYS = {
  posts: 'connect:posts',
  comments: 'connect:comments',
  likes: 'connect:likes',
} as const;

export const DEMO_USER_ID = 1;
