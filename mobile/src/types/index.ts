export type Post = {
  id: number | string;
  username: string;
  timeAgo: string;
  caption: string;
  /** Single image (also used as the video poster). */
  imageUrl?: string | null;
  /** Remote video URL. */
  videoUrl?: string | null;
  /** Bundled video asset (require('*.mp4')) — wins over videoUrl when set. */
  videoAsset?: number | null;
  /** Source frame width / height, used to center video inside the space above its post card. */
  videoAspectRatio?: number;
  /** False when the source file has no audio stream, so the feed can label it clearly. */
  videoHasAudio?: boolean;
  /** Multi-image carousel; when set the slide swipes horizontally. */
  images?: string[] | null;
  isLive?: boolean;
  watchers?: string | null;
  colors: [string, string, string];
  likes: number;
  comments: number;
  shares: number;
};

/** True when the post has no media at all (caption-only / text post). */
export function isTextOnly(post: Post): boolean {
  return !post.imageUrl && !post.videoUrl && !post.videoAsset && !post.images?.length;
}

/** All images for the post: carousel list, or the single imageUrl fallback. */
export function postImages(post: Post): string[] {
  if (post.images && post.images.length > 0) return post.images;
  return post.imageUrl ? [post.imageUrl] : [];
}

export type TrendingItem = {
  img: string;
  tag: string;
  posts: string;
};

export type TrendingData = {
  mainLive: {
    img: string;
    title: string;
    host: string;
    watchers: string;
  };
  items: TrendingItem[];
};

export type FeedItem =
  | { kind: 'post'; key: string; post: Post }
  | { kind: 'trending'; key: string; data: TrendingData };

export type CommentItem = {
  username: string;
  text: string;
  time: string;
};
