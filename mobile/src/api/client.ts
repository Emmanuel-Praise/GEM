import { Post } from '../types';
import { DEMO_POSTS, MOCK_POSTS } from '../data/mockPosts';
import { timeAgoFromISO, watchersLabel } from '../utils/format';

const API_URL = process.env.EXPO_PUBLIC_API_URL ?? 'http://127.0.0.1:5000';

type ApiPost = {
  id: number;
  username: string;
  caption: string;
  media_type: string;
  media_url: string;
  poster_url?: string | null;
  is_live: boolean;
  watchers_count: number;
  theme_colors?: string[] | null;
  shares_count: number;
  likes_count: number;
  comments_count: number;
  created_at: string;
};

function mapApiPost(p: ApiPost): Post {
  const isVideo = p.media_type === 'video';
  const colors =
    Array.isArray(p.theme_colors) && p.theme_colors.length >= 3
      ? (p.theme_colors as [string, string, string])
      : (['#241418', '#130c10', '#0a080b'] as [string, string, string]);
  return {
    id: p.id,
    username: p.username,
    timeAgo: timeAgoFromISO(p.created_at),
    caption: p.caption,
    imageUrl: p.poster_url ?? (isVideo ? null : p.media_url),
    videoUrl: isVideo ? p.media_url : null,
    isLive: p.is_live,
    watchers: p.is_live ? watchersLabel(p.watchers_count) : null,
    colors,
    likes: p.likes_count ?? 0,
    comments: p.comments_count ?? 0,
    shares: p.shares_count ?? 0,
  };
}

export async function fetchPosts(page = 1, limit = 10): Promise<Post[]> {
  try {
    const res = await fetch(`${API_URL}/api/posts?page=${page}&limit=${limit}`, {
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = (await res.json()) as { items?: ApiPost[] };
    if (!Array.isArray(data.items)) throw new Error('Bad payload');
    const mapped = data.items.map(mapApiPost);
    // Bundled demo posts always lead page 1, backend or no backend.
    return page === 1 ? [...DEMO_POSTS, ...mapped] : mapped;
  } catch {
    if (page === 1) return MOCK_POSTS;
    return [];
  }
}
