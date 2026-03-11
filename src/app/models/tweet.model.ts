export interface PageResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  number: number; // page index
  size: number;
}

export interface TweetRequest {
  content: string;
  parentTweetId?: number | null;
}

export interface TweetResponse {
  id: number;
  authorId: number;
  content: string | null;
  parentTweetId: number | null;
  retweetOfId: number | null;
  createdAt: string; // ISO
  hashtags: string[];
}

export interface LikeToggleResponse {
  tweetId: number;
  liked: boolean;
  likeCount: number;
}

export interface FollowResponse {
  targetUserId: number;
  following: boolean;
  followersCount: number;
  followingCount: number;
}