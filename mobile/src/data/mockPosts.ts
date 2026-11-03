import { Post, TrendingData } from '../types';
import flowerVideo from '../../assets/videos/flower.mp4';
import fridayVideo from '../../assets/videos/friday.mp4';
import movieVideo from '../../assets/videos/movie.mp4';
import footballGoalVideo from '../../assets/videos/football_phonk_43499.mp4';
import footballDribbleVideo from '../../assets/videos/football_phonk_43484.mp4';
import footballOneOnOneVideo from '../../assets/videos/football_phonk_43483.mp4';

const DIM_A = '#2c1418';
const DIM_B = '#160c10';
const DIM_C = '#0a080b';

// Bundled clips (assets/videos) — served from the app bundle, so they start
// instantly with no network wait.
export const DEMO_POSTS: Post[] = [
  {
    id: 'd1',
    username: 'petal.cam',
    timeAgo: 'now',
    caption:
      'Live from the greenhouse 🌸 The first bloom of the season just opened — bundled clip, loads instantly.',
    videoAsset: flowerVideo,
    videoAspectRatio: 16 / 9,
    imageUrl:
      'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=900&q=70',
    isLive: true,
    watchers: '3.1K',
    colors: ['#2a1218', '#140a0e', '#0a080b'],
    likes: 15200,
    comments: 664,
    shares: 312,
  },
  {
    id: 'd2',
    username: 'pitchside.gem',
    timeAgo: '26m ago',
    caption:
      'One move. One finish. Original GEM phonk edit. Football footage: Mixkit.',
    videoAsset: footballGoalVideo,
    videoAspectRatio: 16 / 9,
    videoHasAudio: true,
    imageUrl: 'https://assets.mixkit.co/videos/43499/43499-thumb-720-0.jpg',
    colors: ['#183224', '#101b17', '#080b0a'],
    likes: 27400,
    comments: 913,
    shares: 540,
  },
  {
    id: 'd3',
    username: 'night.owl',
    timeAgo: '1h ago',
    caption: 'Late night energy ⚡ sometimes you just hit record and go.',
    videoAsset: fridayVideo,
    videoAspectRatio: 4 / 3,
    imageUrl:
      'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=70',
    colors: ['#1a1622', '#0f0d14', '#08070a'],
    likes: 9800,
    comments: 287,
    shares: 121,
  },
  {
    id: 'd4',
    username: 'city.pulse',
    timeAgo: '3h ago',
    caption:
      'Weekend recap reel 🎬 Low-res on purpose — worst-case video so the feed never hiccups.',
    videoAsset: movieVideo,
    videoAspectRatio: 4 / 3,
    imageUrl:
      'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=900&q=70',
    colors: ['#241318', '#120a0e', '#09070a'],
    likes: 31600,
    comments: 1104,
    shares: 768,
  },
  {
    id: 'd10',
    username: 'touchline.edits',
    timeAgo: 'now',
    caption: 'The last defender. The keeper. One more chance. Original GEM phonk edit. Footage: Mixkit.',
    videoAsset: footballOneOnOneVideo,
    videoAspectRatio: 16 / 9,
    videoHasAudio: true,
    imageUrl: 'https://assets.mixkit.co/videos/43483/43483-thumb-720-0.jpg',
    colors: ['#1b2c25', '#101917', '#080b0a'],
    likes: 18600,
    comments: 284,
    shares: 206,
  },
  {
    id: 'd11',
    username: 'football.frames',
    timeAgo: '18m ago',
    caption: 'Cold first touch. Quick feet. Original GEM phonk edit. Football footage: Mixkit.',
    videoAsset: footballDribbleVideo,
    videoAspectRatio: 16 / 9,
    videoHasAudio: true,
    imageUrl: 'https://assets.mixkit.co/videos/43484/43484-thumb-720-0.jpg',
    colors: ['#223329', '#121c17', '#080b0a'],
    likes: 9300,
    comments: 196,
    shares: 121,
  },
  {
    id: 'd7',
    username: 'grid.gallery',
    timeAgo: '5h ago',
    caption: 'Four squares in a row — small set, big energy 🖼️ Which one is your pick?',
    images: [
      'https://picsum.photos/seed/gem-a/800/800',
      'https://picsum.photos/seed/gem-b/800/800',
      'https://picsum.photos/seed/gem-c/800/800',
      'https://picsum.photos/seed/gem-d/800/800',
    ],
    colors: ['#1c1418', '#100c10', '#08070a'],
    likes: 8700,
    comments: 231,
    shares: 145,
  },
  {
    id: 'd8',
    username: 'slow.mornings',
    timeAgo: '6h ago',
    caption:
      'No photo today, just words.\n\nCoffee went cold twice before I made it out the door. The sky did that thing where it can\'t decide between grey and gold, and for a second the whole street looked like a film still.\n\nSome mornings you don\'t capture anything — you just remember it. ☕️\n\n#slowmornings #nofilter #textpost',
    colors: ['#26141a', '#130b0f', '#09070a'],
    likes: 4300,
    comments: 189,
    shares: 76,
  },
  {
    id: 'd9',
    username: 'ask.gem',
    timeAgo: '8h ago',
    caption: 'Serious question: what\'s the smallest thing that made your whole week better? 👇',
    colors: ['#2a1218', '#140a0e', '#0a080b'],
    likes: 12900,
    comments: 2860,
    shares: 410,
  },
];

const SEED_POSTS: Post[] = [
  {
    id: 1,
    username: 'street.life',
    timeAgo: '2h ago',
    caption:
      'Sunday walk through the city. Found this old beauty parked on 5th — the light was unreal ✨ #citywalk #filmphotography',
    imageUrl:
      'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=900&q=70',
    colors: [DIM_A, DIM_B, DIM_C],
    likes: 28400,
    comments: 1180,
    shares: 842,
  },
  {
    id: 2,
    username: 'skate.ben',
    timeAgo: '4h ago',
    caption:
      'Longboarding with a very long stick. Don’t ask 😂 Full clip drops tomorrow — turn post notifications on.',
    imageUrl:
      'https://images.unsplash.com/photo-1547447134-cd3f5c716030?auto=format&fit=crop&w=900&q=70',
    colors: ['#241318', '#120a0e', '#09070a'],
    likes: 41700,
    comments: 2140,
    shares: 1410,
  },
  {
    id: 3,
    username: 'bloom.cam',
    timeAgo: 'now',
    caption:
      'Live from the greenhouse 🌸 The first bloom of the season just opened — come hang while it lasts.',
    videoUrl: 'https://mdn.github.io/shared-assets/videos/flower.mp4',
    imageUrl:
      'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=900&q=70',
    isLive: true,
    watchers: '2.8K',
    colors: ['#2a1218', '#140a0e', '#0a080b'],
    likes: 12300,
    comments: 542,
    shares: 221,
  },
  {
    id: 4,
    username: 'snow.fluff',
    timeAgo: '5h ago',
    caption: 'Garden time with the fluffiest boy 🐶 He has officially claimed the flower bed.',
    imageUrl:
      'https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=900&q=70',
    colors: ['#26141a', '#130b0f', '#09070a'],
    likes: 33100,
    comments: 980,
    shares: 611,
  },
  {
    id: 5,
    username: 'nature.vibes',
    timeAgo: '6h ago',
    caption:
      'Morning reflections. Sometimes you just need to step back and breathe. 🏔️ #nature #peaceful',
    imageUrl:
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=70',
    colors: ['#1c1418', '#100c10', '#08070a'],
    likes: 18900,
    comments: 432,
    shares: 156,
  },
  {
    id: 6,
    username: 'tech.daily',
    timeAgo: '8h ago',
    caption:
      'Setting up the new workstation. It’s all about the clean aesthetic. 💻✨ #setup #tech',
    imageUrl:
      'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&w=900&q=70',
    colors: ['#1e161c', '#120e12', '#09070b'],
    likes: 22100,
    comments: 890,
    shares: 345,
  },
  {
    id: 7,
    username: 'foodie.joy',
    timeAgo: '10h ago',
    caption: 'Sunday brunch done right. The avocado toast is elite. 🥑🍳 #brunch #foodie',
    imageUrl:
      'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=900&q=70',
    colors: ['#241618', '#130d10', '#0a080b'],
    likes: 15400,
    comments: 620,
    shares: 188,
  },
];

export const MOCK_POSTS: Post[] = [...DEMO_POSTS, ...SEED_POSTS];

export const TRENDING_SLOTS: TrendingData[] = [
  {
    mainLive: {
      img: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=900&q=70',
      title: 'Live Q&A + Product Drop',
      host: '@fashionwithzara',
      watchers: '2.8K',
    },
    items: [
      {
        img: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=400&q=70',
        tag: '#SummerStyle',
        posts: '12.4M posts',
      },
      {
        img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=400&q=70',
        tag: '#TechTok',
        posts: '8.1M posts',
      },
      {
        img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=70',
        tag: '#FoodLovers',
        posts: '6.2M posts',
      },
      {
        img: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=400&q=70',
        tag: '#Travel',
        posts: '15M posts',
      },
    ],
  },
  {
    mainLive: {
      img: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=900&q=70',
      title: 'Retro Tech Unboxing',
      host: '@retrograde',
      watchers: '5.1K',
    },
    items: [
      {
        img: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=400&q=70',
        tag: '#Gadgets',
        posts: '3.4M posts',
      },
      {
        img: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=400&q=70',
        tag: '#Coding',
        posts: '9.1M posts',
      },
      {
        img: 'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=400&q=70',
        tag: '#Design',
        posts: '2.2M posts',
      },
      {
        img: 'https://images.unsplash.com/photo-1531297172864-822d1fe54e1b?auto=format&fit=crop&w=400&q=70',
        tag: '#Sneakers',
        posts: '8.8M posts',
      },
    ],
  },
];

export const COMMENT_POOL = [
  { username: 'maya.k', text: 'this is unreal 😍', time: '2h' },
  { username: 'dev.travels', text: 'where is this?? need to go immediately', time: '1h' },
  { username: 'nina.builds', text: 'the colours in this are perfect', time: '58m' },
  { username: 'sam.runs', text: 'okay this made my whole feed better', time: '44m' },
  { username: 'lee.online', text: 'saving this for later 🔖', time: '31m' },
  { username: 'talks.with.j', text: 'the framing though 👏', time: '18m' },
];
