import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Home,
  Search,
  Compass,
  Film,
  MessageCircle,
  Heart,
  PlusSquare,
  User,
  Sun,
  Moon,
  Bookmark,
  Send,
  MoreHorizontal,
  ChevronLeft,
  ChevronRight,
  X,
  Volume2,
  VolumeX,
  Music,
  CheckCircle2,
  MapPin,
  Smile,
  Grid,
  Sparkles,
  Image as ImageIcon,
  Sliders,
  Camera,
  Check,
  Edit3
} from 'lucide-react';

// --- INITIAL MOCK DATA ---
const CURRENT_USER = {
  id: 'u_me',
  username: 'arjun.kapoor',
  fullName: 'Arjun Kapoor',
  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80',
  bio: 'Visual Storyteller & Product Designer 📍 Mumbai\nChasing golden hours & filter coffee ☕✨\n🔗 arjunkapoor.design',
  followers: 2840,
  following: 412,
  verified: true
};

const INITIAL_STORIES = [
  {
    id: 's_1',
    username: 'aanya.sharma',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&auto=format&fit=crop&q=80',
    viewed: false,
    items: [
      {
        id: 'si_1',
        image: 'https://images.unsplash.com/photo-1567157577867-05ccb1388e66?w=900&auto=format&fit=crop&q=80',
        caption: 'Monsoon magic at Marine Drive 🌧️🌊',
        time: '2h'
      },
      {
        id: 'si_2',
        image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=900&auto=format&fit=crop&q=80',
        caption: 'Bandra cafe mornings ☕🥐',
        time: '1h'
      }
    ]
  },
  {
    id: 's_2',
    username: 'rohan.builds',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80',
    viewed: false,
    items: [
      {
        id: 'si_3',
        image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900&auto=format&fit=crop&q=80',
        caption: 'Late night shipping mode 💻🚀',
        time: '4h'
      }
    ]
  },
  {
    id: 's_3',
    username: 'meera.travels',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
    viewed: false,
    items: [
      {
        id: 'si_4',
        image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=900&auto=format&fit=crop&q=80',
        caption: 'Sunrise over Jaipur palaces ✨🏰',
        time: '5h'
      }
    ]
  },
  {
    id: 's_4',
    username: 'kabir.lens',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&auto=format&fit=crop&q=80',
    viewed: false,
    items: [
      {
        id: 'si_5',
        image: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?w=900&auto=format&fit=crop&q=80',
        caption: 'Neon reflections in Tokyo 🏮',
        time: '7h'
      }
    ]
  },
  {
    id: 's_5',
    username: 'diya.studio',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200&auto=format&fit=crop&q=80',
    viewed: true,
    items: [
      {
        id: 'si_6',
        image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=900&auto=format&fit=crop&q=80',
        caption: 'New ceramic collection glazing day 🎨',
        time: '9h'
      }
    ]
  },
  {
    id: 's_6',
    username: 'vikram.eats',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200&auto=format&fit=crop&q=80',
    viewed: true,
    items: [
      {
        id: 'si_7',
        image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=900&auto=format&fit=crop&q=80',
        caption: 'Wood-fired sourdough perfection 🍕🔥',
        time: '11h'
      }
    ]
  }
];

const INITIAL_POSTS = [
  {
    id: 'p_1',
    userId: 'u_1',
    username: 'aanya.sharma',
    userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&auto=format&fit=crop&q=80',
    verified: true,
    location: 'Colaba, Mumbai',
    images: [
      'https://images.unsplash.com/photo-1567157577867-05ccb1388e66?w=1080&auto=format&fit=crop&q=85',
      'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=1080&auto=format&fit=crop&q=85',
      'https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?w=1080&auto=format&fit=crop&q=85'
    ],
    filter: '',
    likes: 1482,
    liked: false,
    saved: false,
    caption: 'Golden hour hits different along the Arabian Sea. Swipe for the heritage architecture walk through South Mumbai ✨🌊📸',
    timestamp: '2 HOURS AGO',
    comments: [
      { id: 'c_1', username: 'kabir.lens', text: 'The light in the second frame is unreal! 🔥' },
      { id: 'c_2', username: 'meera.travels', text: 'Missing Bombay evenings so much ❤️' }
    ]
  },
  {
    id: 'p_2',
    userId: 'u_me',
    username: 'arjun.kapoor',
    userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80',
    verified: true,
    location: 'Bandra West, Mumbai',
    images: [
      'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1080&auto=format&fit=crop&q=85'
    ],
    filter: 'contrast(1.08) saturate(1.15)',
    likes: 934,
    liked: true,
    saved: true,
    caption: 'Sunday pour-over ritual and sketching out new interface ideas. Quiet corners in Pali Hill ☕📓',
    timestamp: '5 HOURS AGO',
    comments: [
      { id: 'c_3', username: 'rohan.builds', text: 'Best spot to get deep work done!' }
    ]
  },
  {
    id: 'p_3',
    userId: 'u_3',
    username: 'meera.travels',
    userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
    verified: true,
    location: 'Udaipur, Rajasthan',
    images: [
      'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1080&auto=format&fit=crop&q=85',
      'https://images.unsplash.com/photo-1599661046289-e31897846e41?w=1080&auto=format&fit=crop&q=85'
    ],
    filter: '',
    likes: 3290,
    liked: false,
    saved: false,
    caption: 'Reflections across Lake Pichola at dawn. Every archway tells a centuries-old story 🕌🌅',
    timestamp: '9 HOURS AGO',
    comments: [
      { id: 'c_4', username: 'diya.studio', text: 'Color palette goals 😍' },
      { id: 'c_5', username: 'vikram.eats', text: 'Need your Udaipur food recs ASAP!' }
    ]
  },
  {
    id: 'p_4',
    userId: 'u_2',
    username: 'rohan.builds',
    userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80',
    verified: false,
    location: 'Bengaluru, India',
    images: [
      'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1080&auto=format&fit=crop&q=85'
    ],
    filter: '',
    likes: 765,
    liked: false,
    saved: true,
    caption: 'Minimal desk setup refresh complete. Clean lines, mechanical tactile feedback, zero distractions ⚡⌨️',
    timestamp: '1 DAY AGO',
    comments: []
  }
];

const SUGGESTED_USERS = [
  {
    id: 'sug_1',
    username: 'tanya.creates',
    subtitle: 'Followed by aanya.sharma + 12 more',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&auto=format&fit=crop&q=80',
    following: false
  },
  {
    id: 'sug_2',
    username: 'dev.architect',
    subtitle: 'New to Instagram',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=200&auto=format&fit=crop&q=80',
    following: false
  },
  {
    id: 'sug_3',
    username: 'sana.botanicals',
    subtitle: 'Followed by diya.studio',
    avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=200&auto=format&fit=crop&q=80',
    following: false
  },
  {
    id: 'sug_4',
    username: 'aditya.runs',
    subtitle: 'Suggested for you',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=200&auto=format&fit=crop&q=80',
    following: false
  }
];

const EXPLORE_ITEMS = [
  {
    id: 'exp_1',
    image: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?w=800&auto=format&fit=crop&q=80',
    likes: 4520,
    comments: 112,
    username: 'kabir.lens',
    userAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&auto=format&fit=crop&q=80',
    location: 'Shinjuku, Tokyo',
    caption: 'Midnight rain reflections in Tokyo alleys 🏮🌧️',
    tall: true
  },
  {
    id: 'exp_2',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&auto=format&fit=crop&q=80',
    likes: 2190,
    comments: 64,
    username: 'vikram.eats',
    userAvatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200&auto=format&fit=crop&q=80',
    location: 'Indiranagar, Bengaluru',
    caption: '72-hour fermented Neapolitan margherita fresh out of the oven 🍕🔥',
    tall: false
  },
  {
    id: 'exp_3',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=800&auto=format&fit=crop&q=80',
    likes: 1840,
    comments: 43,
    username: 'diya.studio',
    userAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200&auto=format&fit=crop&q=80',
    location: 'Jaipur, India',
    caption: 'Handcrafted stoneware textures ready for kiln firing 🏺✨',
    tall: false
  },
  {
    id: 'exp_4',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&auto=format&fit=crop&q=80',
    likes: 8910,
    comments: 230,
    username: 'meera.travels',
    userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
    location: 'Yosemite Valley',
    caption: 'First light hitting the granite cliffs 🏔️🌲',
    tall: true
  },
  {
    id: 'exp_5',
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=800&auto=format&fit=crop&q=80',
    likes: 1520,
    comments: 38,
    username: 'aanya.sharma',
    userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&auto=format&fit=crop&q=80',
    location: 'Lower Parel, Mumbai',
    caption: 'Botanical cocktail hour with city skyline views 🍹🌿',
    tall: false
  },
  {
    id: 'exp_6',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=80',
    likes: 3410,
    comments: 95,
    username: 'rohan.builds',
    userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80',
    location: 'Cyber Hub, Gurugram',
    caption: 'Macro shot of custom silicon architecture ⚡🔬',
    tall: false
  }
];

const INITIAL_REELS = [
  {
    id: 'r_1',
    username: 'kabir.lens',
    userAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&auto=format&fit=crop&q=80',
    image: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=900&auto=format&fit=crop&q=85',
    caption: 'Chasing local trains & monsoon clouds across Mumbai 🚆🌧️ #MumbaiDiaries #StreetPhotography',
    audio: 'kabir.lens • Original Audio - Monsoon Lo-Fi',
    likes: 12400,
    comments: 342,
    liked: false,
    following: false
  },
  {
    id: 'r_2',
    username: 'meera.travels',
    userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
    image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?w=900&auto=format&fit=crop&q=85',
    caption: 'Morning boat ride in Varanasi — timeless serenity on the ghats 🛶🌅 #IncredibleIndia',
    audio: 'Acoustic Sitar & Morning Breeze • Trending',
    likes: 28900,
    comments: 618,
    liked: true,
    following: true
  },
  {
    id: 'r_3',
    username: 'aanya.sharma',
    userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&auto=format&fit=crop&q=80',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=900&auto=format&fit=crop&q=85',
    caption: '3 hidden specialty coffee spots in Bandra you need to bookmark ☕✨ #MumbaiCafes',
    audio: 'Bossa Nova Sunday • Cafe Beats',
    likes: 8420,
    comments: 189,
    liked: false,
    following: true
  }
];

const INITIAL_CHATS = [
  {
    id: 'chat_1',
    username: 'aanya.sharma',
    fullName: 'Aanya Sharma',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&auto=format&fit=crop&q=80',
    online: true,
    unread: true,
    messages: [
      { id: 'm_1', sender: 'them', text: 'Hey Arjun! Are we still on for the photo walk at Ballard Estate tomorrow?', time: '10:14 AM' },
      { id: 'm_2', sender: 'me', text: '100%! Bringing my 35mm prime lens. Let’s meet near Horniman Circle at 7:30 AM?', time: '10:18 AM' },
      { id: 'm_3', sender: 'them', text: 'Sounds perfect! Grabbing cortados right after ☕✨', time: '10:20 AM' }
    ]
  },
  {
    id: 'chat_2',
    username: 'rohan.builds',
    fullName: 'Rohan Malhotra',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80',
    online: true,
    unread: false,
    messages: [
      { id: 'm_4', sender: 'me', text: 'Just saw your new desk setup post, super clean!', time: 'Yesterday' },
      { id: 'm_5', sender: 'them', text: 'Thanks bro! Appreciate it 🙌', time: 'Yesterday' }
    ]
  },
  {
    id: 'chat_3',
    username: 'meera.travels',
    fullName: 'Meera Nair',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
    online: false,
    unread: false,
    messages: [
      { id: 'm_6', sender: 'them', text: 'Sent you the Udaipur itinerary doc!', time: '2d' }
    ]
  }
];

const SAMPLE_CREATE_PHOTOS = [
  {
    label: 'Mumbai Sea Link',
    url: 'https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?w=1080&auto=format&fit=crop&q=85'
  },
  {
    label: 'Artisan Matcha',
    url: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=1080&auto=format&fit=crop&q=85'
  },
  {
    label: 'Himalayan Mist',
    url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1080&auto=format&fit=crop&q=85'
  },
  {
    label: 'Neon Architecture',
    url: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=1080&auto=format&fit=crop&q=85'
  }
];

const CSS_FILTERS = [
  { name: 'Normal', css: '' },
  { name: 'Clarendon', css: 'contrast(1.2) saturate(1.35)' },
  { name: 'Gingham', css: 'brightness(1.05) hue-rotate(-10deg) sepia(0.15)' },
  { name: 'Moon', css: 'grayscale(1) contrast(1.1) brightness(1.1)' },
  { name: 'Lark', css: 'contrast(0.95) brightness(1.12) saturate(1.15)' }
];

// --- INSTAGRAM WORDMARK SVG ---
const InstagramLogo = ({ className = '' }) => (
  <span
    className={`font-serif italic font-bold tracking-tight select-none text-2xl ${className}`}
    style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
  >
    Instagram
  </span>
);

// --- MAIN APPLICATION ---
export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState('home'); // 'home' | 'explore' | 'reels' | 'messages' | 'profile'
  const [searchOpen, setSearchOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // App Data State
  const [currentUser, setCurrentUser] = useState(CURRENT_USER);
  const [stories, setStories] = useState(INITIAL_STORIES);
  const [posts, setPosts] = useState(INITIAL_POSTS);
  const [suggestedUsers, setSuggestedUsers] = useState(SUGGESTED_USERS);
  const [reels, setReels] = useState(INITIAL_REELS);
  const [chats, setChats] = useState(INITIAL_CHATS);
  const [activeChatId, setActiveChatId] = useState('chat_1');

  // Interactive Modals & Overlays
  const [activeStoryUserIndex, setActiveStoryUserIndex] = useState(null);
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [selectedDetailPost, setSelectedDetailPost] = useState(null);
  const [editProfileOpen, setEditProfileOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  // Toast helper
  const showToast = useCallback((msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2600);
  }, []);

  // Post Interactions
  const handleToggleLike = (postId, forceLike = false) => {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== postId) return post;
        const nextLiked = forceLike ? true : !post.liked;
        if (nextLiked === post.liked) return post;
        return {
          ...post,
          liked: nextLiked,
          likes: nextLiked ? post.likes + 1 : post.likes - 1
        };
      })
    );
  };

  const handleToggleSave = (postId) => {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== postId) return post;
        const nextSaved = !post.saved;
        showToast(nextSaved ? 'Saved to collection' : 'Removed from saved');
        return { ...post, saved: nextSaved };
      })
    );
  };

  const handleAddComment = (postId, text) => {
    if (!text.trim()) return;
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== postId) return post;
        return {
          ...post,
          comments: [
            ...post.comments,
            { id: `c_${Date.now()}`, username: currentUser.username, text: text.trim() }
          ]
        };
      })
    );
  };

  const handleToggleFollowSuggested = (userId) => {
    setSuggestedUsers((prev) =>
      prev.map((u) => {
        if (u.id !== userId) return u;
        const next = !u.following;
        setCurrentUser((cu) => ({
          ...cu,
          following: next ? cu.following + 1 : cu.following - 1
        }));
        return { ...u, following: next };
      })
    );
  };

  const handlePublishPost = ({ imageUrl, filter, caption, location }) => {
    const newPost = {
      id: `p_${Date.now()}`,
      userId: currentUser.id,
      username: currentUser.username,
      userAvatar: currentUser.avatar,
      verified: currentUser.verified,
      location: location || '',
      images: [imageUrl],
      filter,
      likes: 1,
      liked: true,
      saved: false,
      caption,
      timestamp: 'JUST NOW',
      comments: []
    };
    setPosts((prev) => [newPost, ...prev]);
    setCreateModalOpen(false);
    setActiveTab('home');
    showToast('Your post has been shared!');
  };

  const markStoryViewed = (index) => {
    setStories((prev) =>
      prev.map((s, idx) => (idx === index ? { ...s, viewed: true } : s))
    );
  };

  // Theme utility classes
  const bgMain = darkMode ? 'bg-black text-zinc-100' : 'bg-white text-zinc-900';
  const bgElevated = darkMode ? 'bg-zinc-950 border-zinc-800' : 'bg-white border-zinc-200';
  const textMuted = darkMode ? 'text-zinc-400' : 'text-zinc-500';
  const hoverBg = darkMode ? 'hover:bg-zinc-900' : 'hover:bg-zinc-100';

  return (
    <div className={`min-h-screen flex flex-col md:flex-row transition-colors duration-200 ${bgMain}`}>
      {/* --- MOBILE TOP HEADER --- */}
      <header
        className={`md:hidden sticky top-0 z-30 flex items-center justify-between px-4 h-14 border-b ${bgElevated}`}
      >
        <button
          onClick={() => {
            setActiveTab('home');
            setSearchOpen(false);
            setNotificationsOpen(false);
          }}
          className="flex items-center"
        >
          <InstagramLogo />
        </button>

        <div className="flex items-center gap-4">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 rounded-full ${hoverBg}`}
            aria-label="Toggle theme"
          >
            {darkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5" />}
          </button>
          <button
            onClick={() => setNotificationsOpen(!notificationsOpen)}
            className="relative p-1.5"
            aria-label="Notifications"
          >
            <Heart className="w-6 h-6" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-rose-500 rounded-full" />
          </button>
          <button
            onClick={() => setActiveTab('messages')}
            className="relative p-1.5"
            aria-label="Messages"
          >
            <MessageCircle className="w-6 h-6" />
            <span className="absolute -top-0.5 -right-0.5 bg-rose-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
              1
            </span>
          </button>
        </div>
      </header>

      {/* --- DESKTOP LEFT FIXED SIDEBAR --- */}
      <aside
        className={`hidden md:flex flex-col justify-between fixed top-0 left-0 h-screen z-30 border-r transition-all duration-200 ${
          searchOpen || notificationsOpen || activeTab === 'messages' ? 'w-20' : 'w-60 xl:w-64'
        } px-3 py-6 ${bgElevated}`}
      >
        <div>
          {/* Brand Logo */}
          <button
            onClick={() => {
              setActiveTab('home');
              setSearchOpen(false);
              setNotificationsOpen(false);
            }}
            className="px-3 mb-8 flex items-center gap-3 text-left"
          >
            {searchOpen || notificationsOpen || activeTab === 'messages' ? (
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 p-0.5 flex items-center justify-center">
                <div className={`w-full h-full rounded-[10px] flex items-center justify-center ${darkMode ? 'bg-black' : 'bg-white'}`}>
                  <Camera className="w-5 h-5" />
                </div>
              </div>
            ) : (
              <InstagramLogo />
            )}
          </button>

          {/* Navigation Items */}
          <nav className="space-y-1.5">
            <SidebarItem
              icon={Home}
              label="Home"
              active={activeTab === 'home' && !searchOpen && !notificationsOpen}
              collapsed={searchOpen || notificationsOpen || activeTab === 'messages'}
              darkMode={darkMode}
              onClick={() => {
                setActiveTab('home');
                setSearchOpen(false);
                setNotificationsOpen(false);
              }}
            />
            <SidebarItem
              icon={Search}
              label="Search"
              active={searchOpen}
              collapsed={searchOpen || notificationsOpen || activeTab === 'messages'}
              darkMode={darkMode}
              onClick={() => {
                setSearchOpen(!searchOpen);
                setNotificationsOpen(false);
              }}
            />
            <SidebarItem
              icon={Compass}
              label="Explore"
              active={activeTab === 'explore' && !searchOpen && !notificationsOpen}
              collapsed={searchOpen || notificationsOpen || activeTab === 'messages'}
              darkMode={darkMode}
              onClick={() => {
                setActiveTab('explore');
                setSearchOpen(false);
                setNotificationsOpen(false);
              }}
            />
            <SidebarItem
              icon={Film}
              label="Reels"
              active={activeTab === 'reels' && !searchOpen && !notificationsOpen}
              collapsed={searchOpen || notificationsOpen || activeTab === 'messages'}
              darkMode={darkMode}
              onClick={() => {
                setActiveTab('reels');
                setSearchOpen(false);
                setNotificationsOpen(false);
              }}
            />
            <SidebarItem
              icon={MessageCircle}
              label="Messages"
              badge={chats.filter((c) => c.unread).length}
              active={activeTab === 'messages' && !searchOpen && !notificationsOpen}
              collapsed={searchOpen || notificationsOpen || activeTab === 'messages'}
              darkMode={darkMode}
              onClick={() => {
                setActiveTab('messages');
                setSearchOpen(false);
                setNotificationsOpen(false);
              }}
            />
            <SidebarItem
              icon={Heart}
              label="Notifications"
              dot
              active={notificationsOpen}
              collapsed={searchOpen || notificationsOpen || activeTab === 'messages'}
              darkMode={darkMode}
              onClick={() => {
                setNotificationsOpen(!notificationsOpen);
                setSearchOpen(false);
              }}
            />
            <SidebarItem
              icon={PlusSquare}
              label="Create"
              active={createModalOpen}
              collapsed={searchOpen || notificationsOpen || activeTab === 'messages'}
              darkMode={darkMode}
              onClick={() => setCreateModalOpen(true)}
            />
            <button
              onClick={() => {
                setActiveTab('profile');
                setSearchOpen(false);
                setNotificationsOpen(false);
              }}
              className={`w-full flex items-center gap-4 px-3 py-3 rounded-xl transition-all ${hoverBg} ${
                activeTab === 'profile' ? 'font-bold' : 'font-normal'
              }`}
            >
              <img
                src={currentUser.avatar}
                alt={currentUser.username}
                className={`w-6 h-6 rounded-full object-cover ${
                  activeTab === 'profile' ? 'ring-2 ring-rose-500' : ''
                }`}
              />
              {!(searchOpen || notificationsOpen || activeTab === 'messages') && (
                <span className="text-[15px]">Profile</span>
              )}
            </button>
          </nav>
        </div>

        {/* Bottom Theme Toggle */}
        <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`w-full flex items-center gap-4 px-3 py-3 rounded-xl transition-all ${hoverBg}`}
          >
            {darkMode ? (
              <Sun className="w-6 h-6 text-amber-400 shrink-0" />
            ) : (
              <Moon className="w-6 h-6 shrink-0" />
            )}
            {!(searchOpen || notificationsOpen || activeTab === 'messages') && (
              <span className="text-[15px]">{darkMode ? 'Light mode' : 'Dark mode'}</span>
            )}
          </button>
        </div>
      </aside>

      {/* --- SLIDE-OUT SEARCH DRAWER --- */}
      {searchOpen && (
        <div
          className={`fixed inset-y-0 left-0 md:left-20 z-20 w-full sm:w-96 border-r p-6 shadow-2xl transition-all ${bgElevated}`}
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Search</h2>
            <button onClick={() => setSearchOpen(false)} className={`p-1.5 rounded-full ${hoverBg}`}>
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="relative mb-6">
            <Search className={`w-4 h-4 absolute left-3.5 top-3 ${textMuted}`} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search creators, places, tags..."
              className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-sm outline-none ${
                darkMode ? 'bg-zinc-900 text-white placeholder-zinc-500' : 'bg-zinc-100 text-zinc-900 placeholder-zinc-500'
              }`}
            />
          </div>
          <div className="space-y-3">
            <p className={`text-xs font-semibold uppercase tracking-wider ${textMuted}`}>
              {searchQuery ? 'Matching Accounts' : 'Suggested Creators'}
            </p>
            {[...suggestedUsers, ...INITIAL_STORIES.map((s) => ({ id: s.id, username: s.username, subtitle: 'Creator', avatar: s.avatar }))]
              .filter((u) => u.username.toLowerCase().includes(searchQuery.toLowerCase()))
              .slice(0, 6)
              .map((user) => (
                <div
                  key={user.id}
                  onClick={() => {
                    setSearchOpen(false);
                    setActiveTab('explore');
                  }}
                  className={`flex items-center gap-3 p-2 rounded-xl cursor-pointer ${hoverBg}`}
                >
                  <img src={user.avatar} alt={user.username} className="w-11 h-11 rounded-full object-cover" />
                  <div>
                    <p className="text-sm font-semibold">{user.username}</p>
                    <p className={`text-xs ${textMuted}`}>{user.subtitle}</p>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* --- SLIDE-OUT NOTIFICATIONS DRAWER --- */}
      {notificationsOpen && (
        <div
          className={`fixed inset-y-0 left-0 md:left-20 z-20 w-full sm:w-96 border-r p-6 shadow-2xl overflow-y-auto ${bgElevated}`}
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Notifications</h2>
            <button onClick={() => setNotificationsOpen(false)} className={`p-1.5 rounded-full ${hoverBg}`}>
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="space-y-4">
            <p className={`text-xs font-semibold uppercase tracking-wider ${textMuted}`}>Today</p>
            {[
              {
                user: 'aanya.sharma',
                avatar: INITIAL_STORIES[0].avatar,
                action: 'liked your photo.',
                time: '14m',
                thumb: INITIAL_POSTS[1].images[0]
              },
              {
                user: 'rohan.builds',
                avatar: INITIAL_STORIES[1].avatar,
                action: 'commented: "Best spot to get deep work done!"',
                time: '1h',
                thumb: INITIAL_POSTS[1].images[0]
              },
              {
                user: 'kabir.lens',
                avatar: INITIAL_STORIES[3].avatar,
                action: 'started following you.',
                time: '3h',
                followBtn: true
              },
              {
                user: 'meera.travels',
                avatar: INITIAL_STORIES[2].avatar,
                action: 'mentioned you in a story.',
                time: '5h',
                thumb: INITIAL_POSTS[2].images[0]
              }
            ].map((item, idx) => (
              <div key={idx} className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <img src={item.avatar} alt={item.user} className="w-10 h-10 rounded-full object-cover shrink-0" />
                  <p className="text-sm leading-snug">
                    <span className="font-semibold">{item.user}</span> {item.action}{' '}
                    <span className={`text-xs ${textMuted}`}>{item.time}</span>
                  </p>
                </div>
                {item.thumb && (
                  <img src={item.thumb} alt="Post" className="w-10 h-10 rounded-md object-cover shrink-0" />
                )}
                {item.followBtn && (
                  <button
                    onClick={() => showToast(`Following ${item.user}`)}
                    className="px-3 py-1.5 rounded-lg bg-sky-500 hover:bg-sky-600 text-white text-xs font-semibold shrink-0"
                  >
                    Follow
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* --- MAIN CONTENT VIEWPORT --- */}
      <main
        className={`flex-1 pb-20 md:pb-8 transition-all duration-200 ${
          searchOpen || notificationsOpen || activeTab === 'messages'
            ? 'md:pl-20'
            : 'md:pl-60 xl:pl-64'
        }`}
      >
        {activeTab === 'home' && (
          <div className="max-w-5xl mx-auto flex justify-center gap-12 px-2 sm:px-6 pt-4 md:pt-8">
            {/* Center Feed Column */}
            <div className="w-full max-w-[470px]">
              {/* Interactive Stories Bar */}
              <StoriesBar
                stories={stories}
                currentUser={currentUser}
                darkMode={darkMode}
                onSelectStory={(idx) => {
                  markStoryViewed(idx);
                  setActiveStoryUserIndex(idx);
                }}
                onOpenCreate={() => setCreateModalOpen(true)}
              />

              {/* Feed Posts */}
              <div className="mt-4 space-y-6">
                {posts.map((post) => (
                  <PostCard
                    key={post.id}
                    post={post}
                    darkMode={darkMode}
                    onLike={(force) => handleToggleLike(post.id, force)}
                    onSave={() => handleToggleSave(post.id)}
                    onComment={(text) => handleAddComment(post.id, text)}
                    onShare={() => showToast(`Link copied for @${post.username}'s post`)}
                    onOpenDetail={() => setSelectedDetailPost(post)}
                  />
                ))}
              </div>
            </div>

            {/* Desktop Right Sidebar */}
            <aside className="hidden lg:block w-80 pt-2 shrink-0">
              {/* Current User Profile Switcher */}
              <div className="flex items-center justify-between mb-6">
                <div
                  onClick={() => setActiveTab('profile')}
                  className="flex items-center gap-3 cursor-pointer"
                >
                  <img
                    src={currentUser.avatar}
                    alt={currentUser.username}
                    className="w-11 h-11 rounded-full object-cover"
                  />
                  <div>
                    <div className="flex items-center gap-1">
                      <p className="text-sm font-semibold">{currentUser.username}</p>
                      <CheckCircle2 className="w-3.5 h-3.5 text-sky-500 fill-sky-500/10" />
                    </div>
                    <p className={`text-xs ${textMuted}`}>{currentUser.fullName}</p>
                  </div>
                </div>
                <button
                  onClick={() => showToast('Switched account context')}
                  className="text-xs font-semibold text-sky-500 hover:text-sky-400"
                >
                  Switch
                </button>
              </div>

              {/* Suggested For You Header */}
              <div className="flex items-center justify-between mb-4">
                <span className={`text-sm font-semibold ${textMuted}`}>Suggested for you</span>
                <button
                  onClick={() => setActiveTab('explore')}
                  className="text-xs font-semibold hover:opacity-70"
                >
                  See All
                </button>
              </div>

              {/* Suggested Accounts List */}
              <div className="space-y-3.5">
                {suggestedUsers.map((user) => (
                  <div key={user.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={user.avatar}
                        alt={user.username}
                        className="w-9 h-9 rounded-full object-cover shrink-0"
                      />
                      <div className="truncate">
                        <p className="text-sm font-semibold truncate">{user.username}</p>
                        <p className={`text-[11px] truncate ${textMuted}`}>{user.subtitle}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleToggleFollowSuggested(user.id)}
                      className={`text-xs font-semibold ml-2 shrink-0 transition-colors ${
                        user.following
                          ? darkMode
                            ? 'text-zinc-300 hover:text-white'
                            : 'text-zinc-700 hover:text-black'
                          : 'text-sky-500 hover:text-sky-400'
                      }`}
                    >
                      {user.following ? 'Following' : 'Follow'}
                    </button>
                  </div>
                ))}
              </div>

              {/* Footer Metadata */}
              <div className={`mt-8 text-[11px] leading-relaxed space-y-3 ${textMuted}`}>
                <p>About • Help • Press • API • Jobs • Privacy • Terms • Locations • Language</p>
                <p>© 2026 INSTAGRAM FROM META</p>
              </div>
            </aside>
          </div>
        )}

        {activeTab === 'explore' && (
          <ExploreView
            items={EXPLORE_ITEMS}
            darkMode={darkMode}
            onSelectItem={(item) =>
              setSelectedDetailPost({
                id: item.id,
                username: item.username,
                userAvatar: item.userAvatar,
                verified: true,
                location: item.location,
                images: [item.image],
                filter: '',
                likes: item.likes,
                liked: false,
                saved: false,
                caption: item.caption,
                timestamp: 'TRENDING',
                comments: [
                  { id: 'ec_1', username: 'aanya.sharma', text: 'Incredible composition! 👏' }
                ]
              })
            }
          />
        )}

        {activeTab === 'reels' && (
          <ReelsView
            reels={reels}
            darkMode={darkMode}
            onToggleLike={(id) =>
              setReels((prev) =>
                prev.map((r) =>
                  r.id === id
                    ? { ...r, liked: !r.liked, likes: r.liked ? r.likes - 1 : r.likes + 1 }
                    : r
                )
              )
            }
            onToggleFollow={(id) =>
              setReels((prev) =>
                prev.map((r) => (r.id === id ? { ...r, following: !r.following } : r))
              )
            }
            onShare={(username) => showToast(`Shared @${username}'s reel`)}
          />
        )}

        {activeTab === 'messages' && (
          <MessagesView
            chats={chats}
            activeChatId={activeChatId}
            darkMode={darkMode}
            currentUser={currentUser}
            onSelectChat={(id) => {
              setActiveChatId(id);
              setChats((prev) =>
                prev.map((c) => (c.id === id ? { ...c, unread: false } : c))
              );
            }}
            onSendMessage={(chatId, text) => {
              if (!text.trim()) return;
              const newMsg = {
                id: `m_${Date.now()}`,
                sender: 'me',
                text: text.trim(),
                time: 'Now'
              };
              setChats((prev) =>
                prev.map((c) =>
                  c.id === chatId ? { ...c, messages: [...c.messages, newMsg] } : c
                )
              );
              // Simulated quick reply
              setTimeout(() => {
                const replies = [
                  'Love that idea! 🔥',
                  'Haha yes totally agree 😂🙌',
                  'Send me the photos once you edit them!',
                  'Let’s catch up soon ✨'
                ];
                const replyText = replies[Math.floor(Math.random() * replies.length)];
                setChats((prev) =>
                  prev.map((c) =>
                    c.id === chatId
                      ? {
                          ...c,
                          messages: [
                            ...c.messages,
                            { id: `m_${Date.now() + 1}`, sender: 'them', text: replyText, time: 'Just now' }
                          ]
                        }
                      : c
                  )
                );
              }, 1100);
            }}
          />
        )}

        {activeTab === 'profile' && (
          <ProfileView
            user={currentUser}
            posts={posts}
            darkMode={darkMode}
            onOpenEdit={() => setEditProfileOpen(true)}
            onOpenCreate={() => setCreateModalOpen(true)}
            onSelectPost={(post) => setSelectedDetailPost(post)}
          />
        )}
      </main>

      {/* --- MOBILE BOTTOM NAVIGATION BAR --- */}
      <nav
        className={`md:hidden fixed bottom-0 inset-x-0 z-30 h-14 border-t flex items-center justify-around px-2 ${bgElevated}`}
      >
        <button onClick={() => setActiveTab('home')} className="p-2" aria-label="Home">
          <Home className={`w-6 h-6 ${activeTab === 'home' ? 'stroke-[2.5px]' : ''}`} />
        </button>
        <button onClick={() => setActiveTab('explore')} className="p-2" aria-label="Explore">
          <Compass className={`w-6 h-6 ${activeTab === 'explore' ? 'stroke-[2.5px]' : ''}`} />
        </button>
        <button onClick={() => setCreateModalOpen(true)} className="p-2" aria-label="Create">
          <PlusSquare className="w-6 h-6" />
        </button>
        <button onClick={() => setActiveTab('reels')} className="p-2" aria-label="Reels">
          <Film className={`w-6 h-6 ${activeTab === 'reels' ? 'stroke-[2.5px]' : ''}`} />
        </button>
        <button onClick={() => setActiveTab('profile')} className="p-2" aria-label="Profile">
          <img
            src={currentUser.avatar}
            alt="Profile"
            className={`w-6 h-6 rounded-full object-cover ${
              activeTab === 'profile' ? 'ring-2 ring-rose-500' : ''
            }`}
          />
        </button>
      </nav>

      {/* --- FULL-SCREEN INTERACTIVE STORY VIEWER MODAL --- */}
      {activeStoryUserIndex !== null && (
        <StoryViewerModal
          stories={stories}
          initialUserIndex={activeStoryUserIndex}
          onClose={() => setActiveStoryUserIndex(null)}
          onUserChange={(idx) => {
            markStoryViewed(idx);
            setActiveStoryUserIndex(idx);
          }}
          onReply={(username, text) => {
            showToast(`Sent reply to @${username}: "${text}"`);
          }}
        />
      )}

      {/* --- CREATE POST MODAL --- */}
      {createModalOpen && (
        <CreatePostModal
          darkMode={darkMode}
          currentUser={currentUser}
          onClose={() => setCreateModalOpen(false)}
          onPublish={handlePublishPost}
        />
      )}

      {/* --- POST DETAIL MODAL (EXPLORE / PROFILE) --- */}
      {selectedDetailPost && (
        <PostDetailModal
          post={selectedDetailPost}
          darkMode={darkMode}
          onClose={() => setSelectedDetailPost(null)}
          onLike={() => {
            handleToggleLike(selectedDetailPost.id);
            setSelectedDetailPost((prev) => ({
              ...prev,
              liked: !prev.liked,
              likes: prev.liked ? prev.likes - 1 : prev.likes + 1
            }));
          }}
          onComment={(text) => {
            handleAddComment(selectedDetailPost.id, text);
            setSelectedDetailPost((prev) => ({
              ...prev,
              comments: [
                ...prev.comments,
                { id: `dc_${Date.now()}`, username: currentUser.username, text }
              ]
            }));
          }}
        />
      )}

      {/* --- EDIT PROFILE MODAL --- */}
      {editProfileOpen && (
        <EditProfileModal
          user={currentUser}
          darkMode={darkMode}
          onClose={() => setEditProfileOpen(false)}
          onSave={(updated) => {
            setCurrentUser((prev) => ({ ...prev, ...updated }));
            setEditProfileOpen(false);
            showToast('Profile updated');
          }}
        />
      )}

      {/* --- FLOATING TOAST FEEDBACK --- */}
      {toastMessage && (
        <div className="fixed bottom-20 md:bottom-8 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-full bg-zinc-900 text-white text-xs font-medium shadow-xl border border-zinc-700 flex items-center gap-2 animate-fade-in">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

// --- SIDEBAR NAV BUTTON COMPONENT ---
function SidebarItem({ icon: Icon, label, active, collapsed, darkMode, badge, dot, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-4 px-3 py-3 rounded-xl transition-all ${
        darkMode ? 'hover:bg-zinc-900' : 'hover:bg-zinc-100'
      } ${active ? 'font-bold' : 'font-normal'}`}
    >
      <div className="relative shrink-0">
        <Icon className={`w-6 h-6 transition-transform ${active ? 'scale-105 stroke-[2.4px]' : ''}`} />
        {badge > 0 && (
          <span className="absolute -top-1.5 -right-1.5 bg-rose-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
            {badge}
          </span>
        )}
        {dot && <span className="absolute top-0 right-0 w-2 h-2 bg-rose-500 rounded-full" />}
      </div>
      {!collapsed && <span className="text-[15px]">{label}</span>}
    </button>
  );
}

// --- INTERACTIVE STORIES BAR ---
function StoriesBar({ stories, currentUser, darkMode, onSelectStory, onOpenCreate }) {
  return (
    <div
      className={`flex items-center gap-4 overflow-x-auto py-3 px-2 sm:px-0 no-scrollbar border-b sm:border-none ${
        darkMode ? 'border-zinc-800' : 'border-zinc-200'
      }`}
    >
      {/* Add Your Story */}
      <button onClick={onOpenCreate} className="flex flex-col items-center gap-1.5 shrink-0 group">
        <div className="relative">
          <img
            src={currentUser.avatar}
            alt="Your story"
            className="w-16 h-16 rounded-full object-cover p-0.5 border border-zinc-300 dark:border-zinc-700"
          />
          <span className="absolute bottom-0 right-0 w-5 h-5 rounded-full bg-sky-500 text-white flex items-center justify-center text-xs font-bold ring-2 ring-white dark:ring-black">
            +
          </span>
        </div>
        <span className="text-xs text-zinc-500 max-w-[70px] truncate">Your story</span>
      </button>

      {/* Creator Stories */}
      {stories.map((story, idx) => (
        <button
          key={story.id}
          onClick={() => onSelectStory(idx)}
          className="flex flex-col items-center gap-1.5 shrink-0 group"
        >
          <div
            className={`p-[2.5px] rounded-full transition-transform group-hover:scale-105 ${
              story.viewed
                ? darkMode
                  ? 'bg-zinc-700'
                  : 'bg-zinc-300'
                : 'bg-gradient-to-tr from-amber-400 via-rose-500 to-fuchsia-600'
            }`}
          >
            <div className={`p-[2px] rounded-full ${darkMode ? 'bg-black' : 'bg-white'}`}>
              <img
                src={story.avatar}
                alt={story.username}
                className="w-14 h-14 rounded-full object-cover"
              />
            </div>
          </div>
          <span
            className={`text-xs max-w-[72px] truncate ${
              story.viewed ? 'text-zinc-400' : darkMode ? 'text-zinc-200' : 'text-zinc-800'
            }`}
          >
            {story.username}
          </span>
        </button>
      ))}
    </div>
  );
}

// --- STORY VIEWER MODAL ---
function StoryViewerModal({ stories, initialUserIndex, onClose, onUserChange, onReply }) {
  const [userIdx, setUserIdx] = useState(initialUserIndex);
  const [itemIdx, setItemIdx] = useState(0);
  const [progress, setProgress] = useState(0);
  const [paused, setPaused] = useState(false);
  const [replyText, setReplyText] = useState('');

  const currentStoryUser = stories[userIdx];
  const currentItem = currentStoryUser?.items[itemIdx];

  const goNext = useCallback(() => {
    if (!currentStoryUser) return;
    if (itemIdx < currentStoryUser.items.length - 1) {
      setItemIdx((prev) => prev + 1);
      setProgress(0);
    } else if (userIdx < stories.length - 1) {
      const nextUser = userIdx + 1;
      setUserIdx(nextUser);
      setItemIdx(0);
      setProgress(0);
      onUserChange(nextUser);
    } else {
      onClose();
    }
  }, [currentStoryUser, itemIdx, userIdx, stories.length, onUserChange, onClose]);

  const goPrev = useCallback(() => {
    if (itemIdx > 0) {
      setItemIdx((prev) => prev - 1);
      setProgress(0);
    } else if (userIdx > 0) {
      const prevUser = userIdx - 1;
      setUserIdx(prevUser);
      setItemIdx(stories[prevUser].items.length - 1);
      setProgress(0);
      onUserChange(prevUser);
    } else {
      setProgress(0);
    }
  }, [itemIdx, userIdx, stories, onUserChange]);

  useEffect(() => {
    if (paused) return;
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          goNext();
          return 0;
        }
        return prev + 2;
      });
    }, 80);
    return () => clearInterval(interval);
  }, [paused, goNext]);

  if (!currentStoryUser || !currentItem) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center select-none">
      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-5 right-5 z-30 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white"
      >
        <X className="w-6 h-6" />
      </button>

      {/* Story Card Container */}
      <div
        className="relative w-full max-w-[400px] h-[100dvh] sm:h-[85vh] sm:rounded-2xl overflow-hidden bg-zinc-900 shadow-2xl flex flex-col justify-between"
        onMouseDown={() => setPaused(true)}
        onMouseUp={() => setPaused(false)}
        onTouchStart={() => setPaused(true)}
        onTouchEnd={() => setPaused(false)}
      >
        {/* Background Media */}
        <img
          src={currentItem.image}
          alt={currentStoryUser.username}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/75 pointer-events-none" />

        {/* Top Progress Bars & Header */}
        <div className="relative z-20 p-3 pt-4">
          <div className="flex gap-1.5 mb-3">
            {currentStoryUser.items.map((item, idx) => (
              <div key={item.id} className="h-0.5 flex-1 bg-white/30 rounded-full overflow-hidden">
                <div
                  className="h-full bg-white transition-all duration-75"
                  style={{
                    width:
                      idx < itemIdx ? '100%' : idx === itemIdx ? `${progress}%` : '0%'
                  }}
                />
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <img
                src={currentStoryUser.avatar}
                alt={currentStoryUser.username}
                className="w-8 h-8 rounded-full object-cover border border-white/50"
              />
              <span className="text-white text-sm font-semibold">{currentStoryUser.username}</span>
              <span className="text-white/70 text-xs">{currentItem.time}</span>
            </div>
            {paused && (
              <span className="text-[10px] uppercase tracking-wider bg-black/50 text-white px-2 py-0.5 rounded">
                Paused
              </span>
            )}
          </div>
        </div>

        {/* Left / Right Invisible Tap Navigation Zones */}
        <div className="relative z-10 flex-1 flex">
          <div
            onClick={(e) => {
              e.stopPropagation();
              goPrev();
            }}
            className="w-1/3 h-full cursor-pointer"
          />
          <div
            onClick={(e) => {
              e.stopPropagation();
              goNext();
            }}
            className="w-2/3 h-full cursor-pointer"
          />
        </div>

        {/* Caption & Quick Reply Footer */}
        <div
          className="relative z-20 p-4 space-y-3"
          onMouseDown={(e) => e.stopPropagation()}
          onTouchStart={(e) => e.stopPropagation()}
        >
          {currentItem.caption && (
            <p className="text-white text-sm text-center drop-shadow px-2">{currentItem.caption}</p>
          )}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!replyText.trim()) return;
              onReply(currentStoryUser.username, replyText);
              setReplyText('');
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={replyText}
              onFocus={() => setPaused(true)}
              onBlur={() => setPaused(false)}
              onChange={(e) => setReplyText(e.target.value)}
              placeholder={`Send message to ${currentStoryUser.username}...`}
              className="flex-1 bg-transparent border border-white/50 rounded-full px-4 py-2 text-sm text-white placeholder-white/70 outline-none focus:border-white"
            />
            <button
              type="submit"
              className="p-2 text-white hover:scale-110 transition-transform"
              aria-label="Send reply"
            >
              <Send className="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

// --- FEED POST CARD ---
function PostCard({ post, darkMode, onLike, onSave, onComment, onShare, onOpenDetail }) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [heartBurst, setHeartBurst] = useState(false);
  const [commentInput, setCommentInput] = useState('');
  const [showAllComments, setShowAllComments] = useState(false);

  const handleDoubleTap = () => {
    onLike(true);
    setHeartBurst(true);
    setTimeout(() => setHeartBurst(false), 750);
  };

  return (
    <article
      className={`border-b pb-5 ${
        darkMode ? 'border-zinc-800' : 'border-zinc-200'
      }`}
    >
      {/* Post Header */}
      <div className="flex items-center justify-between px-2 sm:px-0 py-2.5">
        <div className="flex items-center gap-3">
          <div className="p-[2px] rounded-full bg-gradient-to-tr from-amber-400 via-rose-500 to-purple-600">
            <img
              src={post.userAvatar}
              alt={post.username}
              className={`w-8 h-8 rounded-full object-cover border ${
                darkMode ? 'border-black' : 'border-white'
              }`}
            />
          </div>
          <div>
            <div className="flex items-center gap-1">
              <span className="text-sm font-semibold hover:opacity-75 cursor-pointer">
                {post.username}
              </span>
              {post.verified && (
                <CheckCircle2 className="w-3.5 h-3.5 text-sky-500 fill-sky-500/10" />
              )}
              <span className="text-xs text-zinc-400">• {post.timestamp.toLowerCase()}</span>
            </div>
            {post.location && (
              <p className="text-[11px] text-zinc-500">{post.location}</p>
            )}
          </div>
        </div>
        <button onClick={onOpenDetail} className="p-1.5 text-zinc-500 hover:opacity-70">
          <MoreHorizontal className="w-5 h-5" />
        </button>
      </div>

      {/* Media Carousel Container */}
      <div
        onDoubleClick={handleDoubleTap}
        className="relative aspect-[4/5] w-full bg-zinc-950 sm:rounded-md overflow-hidden select-none cursor-pointer group"
      >
        <img
          src={post.images[slideIndex]}
          alt={post.caption}
          style={{ filter: post.filter || 'none' }}
          className="w-full h-full object-cover transition-all duration-300"
        />

        {/* Double-tap Heart Burst */}
        {heartBurst && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <Heart className="w-24 h-24 text-white fill-white drop-shadow-2xl animate-ping" />
          </div>
        )}

        {/* Carousel Prev/Next Controls */}
        {post.images.length > 1 && (
          <>
            {slideIndex > 0 && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setSlideIndex((i) => i - 1);
                }}
                className="absolute left-2.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80 transition"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            )}
            {slideIndex < post.images.length - 1 && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setSlideIndex((i) => i + 1);
                }}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80 transition"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
            {/* Slide Counter Pill */}
            <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/65 text-white text-[11px] font-medium">
              {slideIndex + 1}/{post.images.length}
            </div>
          </>
        )}
      </div>

      {/* Action Bar */}
      <div className="px-2 sm:px-0 pt-3">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-4">
            <button
              onClick={() => onLike(false)}
              className="hover:scale-110 active:scale-95 transition-transform"
              aria-label="Like"
            >
              <Heart
                className={`w-6 h-6 transition-colors ${
                  post.liked ? 'fill-rose-500 text-rose-500' : ''
                }`}
              />
            </button>
            <button
              onClick={onOpenDetail}
              className="hover:scale-110 transition-transform"
              aria-label="Comment"
            >
              <MessageCircle className="w-6 h-6" />
            </button>
            <button
              onClick={onShare}
              className="hover:scale-110 transition-transform"
              aria-label="Share"
            >
              <Send className="w-6 h-6" />
            </button>
          </div>

          {/* Carousel Dots */}
          {post.images.length > 1 && (
            <div className="flex items-center gap-1">
              {post.images.map((_, i) => (
                <span
                  key={i}
                  className={`h-1.5 rounded-full transition-all ${
                    i === slideIndex ? 'w-2 bg-sky-500' : 'w-1.5 bg-zinc-400/50'
                  }`}
                />
              ))}
            </div>
          )}

          <button
            onClick={onSave}
            className="hover:scale-110 transition-transform"
            aria-label="Save"
          >
            <Bookmark className={`w-6 h-6 ${post.saved ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Likes Count */}
        <p className="text-sm font-semibold mb-1">{post.likes.toLocaleString()} likes</p>

        {/* Caption */}
        <p className="text-sm leading-relaxed">
          <span className="font-semibold mr-1.5">{post.username}</span>
          <span>{post.caption}</span>
        </p>

        {/* Comments Preview */}
        {post.comments.length > 0 && (
          <div className="mt-1.5 space-y-1">
            {post.comments.length > 2 && !showAllComments && (
              <button
                onClick={() => setShowAllComments(true)}
                className="text-xs text-zinc-500 hover:underline"
              >
                View all {post.comments.length} comments
              </button>
            )}
            {(showAllComments ? post.comments : post.comments.slice(-2)).map((c) => (
              <p key={c.id} className="text-sm">
                <span className="font-semibold mr-1.5">{c.username}</span>
                <span>{c.text}</span>
              </p>
            ))}
          </div>
        )}

        {/* Inline Add Comment Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onComment(commentInput);
            setCommentInput('');
          }}
          className="mt-2.5 flex items-center gap-2"
        >
          <input
            type="text"
            value={commentInput}
            onChange={(e) => setCommentInput(e.target.value)}
            placeholder="Add a comment..."
            className="flex-1 bg-transparent text-sm outline-none placeholder-zinc-500"
          />
          {commentInput.trim() && (
            <button
              type="submit"
              className="text-xs font-semibold text-sky-500 hover:text-sky-400"
            >
              Post
            </button>
          )}
        </form>
      </div>
    </article>
  );
}

// --- CREATE POST MODAL ---
function CreatePostModal({ darkMode, currentUser, onClose, onPublish }) {
  const [selectedUrl, setSelectedUrl] = useState(SAMPLE_CREATE_PHOTOS[0].url);
  const [customUrl, setCustomUrl] = useState('');
  const [selectedFilter, setSelectedFilter] = useState(CSS_FILTERS[0]);
  const [caption, setCaption] = useState('');
  const [location, setLocation] = useState('Mumbai, India');

  const activeImage = customUrl.trim() || selectedUrl;

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div
        className={`w-full max-w-3xl rounded-2xl overflow-hidden shadow-2xl border ${
          darkMode ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-white border-zinc-200 text-zinc-900'
        }`}
      >
        {/* Modal Top Bar */}
        <div
          className={`flex items-center justify-between px-4 py-3 border-b ${
            darkMode ? 'border-zinc-800' : 'border-zinc-200'
          }`}
        >
          <button onClick={onClose} className="p-1 hover:opacity-70">
            <X className="w-5 h-5" />
          </button>
          <h3 className="text-sm font-bold">Create new post</h3>
          <button
            onClick={() =>
              onPublish({
                imageUrl: activeImage,
                filter: selectedFilter.css,
                caption,
                location
              })
            }
            className="text-sm font-bold text-sky-500 hover:text-sky-400"
          >
            Share
          </button>
        </div>

        {/* Body Split Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 max-h-[82vh] overflow-y-auto">
          {/* Left Image Preview */}
          <div className="bg-black flex items-center justify-center aspect-square">
            <img
              src={activeImage}
              alt="Preview"
              style={{ filter: selectedFilter.css || 'none' }}
              className="w-full h-full object-cover transition-all duration-200"
            />
          </div>

          {/* Right Controls */}
          <div className="p-4 space-y-4 flex flex-col justify-between">
            <div className="space-y-4">
              {/* Author Badge */}
              <div className="flex items-center gap-2.5">
                <img
                  src={currentUser.avatar}
                  alt={currentUser.username}
                  className="w-8 h-8 rounded-full object-cover"
                />
                <span className="text-sm font-semibold">{currentUser.username}</span>
              </div>

              {/* Caption Textarea */}
              <textarea
                rows={3}
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                placeholder="Write a caption..."
                className={`w-full text-sm rounded-xl p-3 outline-none resize-none ${
                  darkMode ? 'bg-zinc-800 text-white' : 'bg-zinc-100 text-zinc-900'
                }`}
              />

              {/* Location Input */}
              <div
                className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm ${
                  darkMode ? 'bg-zinc-800' : 'bg-zinc-100'
                }`}
              >
                <MapPin className="w-4 h-4 text-zinc-400 shrink-0" />
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Add location"
                  className="bg-transparent flex-1 outline-none"
                />
              </div>

              {/* Photo Presets */}
              <div>
                <p className="text-xs font-semibold text-zinc-400 uppercase mb-2">
                  Choose Sample Photo
                </p>
                <div className="grid grid-cols-4 gap-2">
                  {SAMPLE_CREATE_PHOTOS.map((photo) => (
                    <button
                      key={photo.label}
                      type="button"
                      onClick={() => {
                        setSelectedUrl(photo.url);
                        setCustomUrl('');
                      }}
                      className={`relative aspect-square rounded-lg overflow-hidden border-2 transition ${
                        activeImage === photo.url ? 'border-sky-500 scale-95' : 'border-transparent'
                      }`}
                    >
                      <img src={photo.url} alt={photo.label} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom Image URL */}
              <div>
                <p className="text-xs font-semibold text-zinc-400 uppercase mb-1.5">
                  Or Paste Image URL
                </p>
                <input
                  type="url"
                  value={customUrl}
                  onChange={(e) => setCustomUrl(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className={`w-full text-xs px-3 py-2 rounded-lg outline-none ${
                    darkMode ? 'bg-zinc-800' : 'bg-zinc-100'
                  }`}
                />
              </div>

              {/* CSS Photo Filters */}
              <div>
                <p className="text-xs font-semibold text-zinc-400 uppercase mb-2 flex items-center gap-1.5">
                  <Sliders className="w-3.5 h-3.5" /> Filters
                </p>
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {CSS_FILTERS.map((f) => (
                    <button
                      key={f.name}
                      type="button"
                      onClick={() => setSelectedFilter(f)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium shrink-0 border transition ${
                        selectedFilter.name === f.name
                          ? 'bg-sky-500 text-white border-sky-500'
                          : darkMode
                          ? 'border-zinc-700 hover:bg-zinc-800'
                          : 'border-zinc-300 hover:bg-zinc-100'
                      }`}
                    >
                      {f.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- EXPLORE GRID VIEW ---
function ExploreView({ items, darkMode, onSelectItem }) {
  const [filterTag, setFilterTag] = useState('For You');
  const tags = ['For You', 'Architecture', 'Travel', 'Food & Cafe', 'Tech', 'Street'];

  return (
    <div className="max-w-5xl mx-auto px-3 sm:px-6 pt-4 md:pt-8">
      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-4 no-scrollbar">
        {tags.map((tag) => (
          <button
            key={tag}
            onClick={() => setFilterTag(tag)}
            className={`px-4 py-1.5 rounded-lg text-xs font-semibold shrink-0 transition ${
              filterTag === tag
                ? darkMode
                  ? 'bg-white text-black'
                  : 'bg-zinc-900 text-white'
                : darkMode
                ? 'bg-zinc-900 text-zinc-300 hover:bg-zinc-800'
                : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Responsive Masonry-style Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 sm:gap-4">
        {items.map((item) => (
          <div
            key={item.id}
            onClick={() => onSelectItem(item)}
            className={`relative group cursor-pointer overflow-hidden rounded-md bg-zinc-900 ${
              item.tall ? 'row-span-2 aspect-[3/4]' : 'aspect-square'
            }`}
          >
            <img
              src={item.image}
              alt={item.caption}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-6 text-white font-bold text-sm">
              <span className="flex items-center gap-1.5">
                <Heart className="w-5 h-5 fill-white" /> {item.likes.toLocaleString()}
              </span>
              <span className="flex items-center gap-1.5">
                <MessageCircle className="w-5 h-5 fill-white" /> {item.comments}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// --- REELS VERTICAL FEED VIEW ---
function ReelsView({ reels, onToggleLike, onToggleFollow, onShare }) {
  const [muted, setMuted] = useState(false);

  return (
    <div className="max-w-md mx-auto py-4 px-2 space-y-6">
      {reels.map((reel) => (
        <div
          key={reel.id}
          className="relative h-[78vh] max-h-[680px] w-full rounded-2xl overflow-hidden bg-zinc-950 shadow-2xl select-none"
        >
          <img
            src={reel.image}
            alt={reel.caption}
            className="w-full h-full object-cover scale-105 animate-[pulse_12s_ease-in-out_infinite]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/80" />

          {/* Top Mute Control */}
          <button
            onClick={() => setMuted(!muted)}
            className="absolute top-4 right-4 p-2.5 rounded-full bg-black/50 text-white hover:bg-black/70 transition"
          >
            {muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
          </button>

          {/* Right Vertical Action Stack */}
          <div className="absolute right-3 bottom-6 flex flex-col items-center gap-5 text-white">
            <button
              onClick={() => onToggleLike(reel.id)}
              className="flex flex-col items-center gap-1"
            >
              <Heart
                className={`w-7 h-7 transition-transform active:scale-125 ${
                  reel.liked ? 'fill-rose-500 text-rose-500' : ''
                }`}
              />
              <span className="text-xs font-semibold">{reel.likes.toLocaleString()}</span>
            </button>

            <button className="flex flex-col items-center gap-1">
              <MessageCircle className="w-7 h-7" />
              <span className="text-xs font-semibold">{reel.comments}</span>
            </button>

            <button
              onClick={() => onShare(reel.username)}
              className="flex flex-col items-center gap-1"
            >
              <Send className="w-7 h-7" />
            </button>

            <img
              src={reel.userAvatar}
              alt="Audio cover"
              className="w-8 h-8 rounded-lg object-cover border-2 border-white animate-spin"
              style={{ animationDuration: '8s' }}
            />
          </div>

          {/* Bottom Creator & Audio Ticker */}
          <div className="absolute left-4 right-16 bottom-5 text-white space-y-2.5">
            <div className="flex items-center gap-2.5">
              <img
                src={reel.userAvatar}
                alt={reel.username}
                className="w-9 h-9 rounded-full object-cover border border-white"
              />
              <span className="text-sm font-bold">{reel.username}</span>
              <button
                onClick={() => onToggleFollow(reel.id)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold border transition ${
                  reel.following
                    ? 'bg-white/20 border-white/40 text-white'
                    : 'border-white text-white hover:bg-white hover:text-black'
                }`}
              >
                {reel.following ? 'Following' : 'Follow'}
              </button>
            </div>

            <p className="text-sm leading-snug line-clamp-2">{reel.caption}</p>

            <div className="flex items-center gap-2 text-xs bg-black/40 backdrop-blur-sm px-3 py-1.5 rounded-full w-fit max-w-full">
              <Music className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{reel.audio}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

// --- DIRECT MESSAGES SPLIT-PANE VIEW ---
function MessagesView({ chats, activeChatId, darkMode, currentUser, onSelectChat, onSendMessage }) {
  const [messageInput, setMessageInput] = useState('');
  const activeChat = chats.find((c) => c.id === activeChatId) || chats[0];
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeChat?.messages]);

  return (
    <div className="max-w-5xl mx-auto h-[calc(100vh-7rem)] md:h-screen flex border-x border-zinc-200 dark:border-zinc-800">
      {/* Left Conversations List */}
      <div
        className={`w-full sm:w-80 border-r flex flex-col ${
          darkMode ? 'border-zinc-800' : 'border-zinc-200'
        }`}
      >
        <div className="p-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
          <span className="font-bold text-base">{currentUser.username}</span>
          <Edit3 className="w-5 h-5" />
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-zinc-100 dark:divide-zinc-900">
          {chats.map((chat) => {
            const lastMsg = chat.messages[chat.messages.length - 1];
            const isSelected = chat.id === activeChat.id;
            return (
              <button
                key={chat.id}
                onClick={() => onSelectChat(chat.id)}
                className={`w-full flex items-center gap-3 p-3.5 text-left transition ${
                  isSelected
                    ? darkMode
                      ? 'bg-zinc-900'
                      : 'bg-zinc-100'
                    : darkMode
                    ? 'hover:bg-zinc-900/50'
                    : 'hover:bg-zinc-50'
                }`}
              >
                <div className="relative shrink-0">
                  <img
                    src={chat.avatar}
                    alt={chat.username}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  {chat.online && (
                    <span className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-black" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold truncate">{chat.fullName}</p>
                  <p
                    className={`text-xs truncate ${
                      chat.unread ? 'font-bold text-sky-500' : 'text-zinc-500'
                    }`}
                  >
                    {lastMsg?.text}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right Active Chat Pane */}
      <div className="hidden sm:flex flex-1 flex-col">
        {/* Chat Header */}
        <div className="p-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center gap-3">
          <img
            src={activeChat.avatar}
            alt={activeChat.username}
            className="w-9 h-9 rounded-full object-cover"
          />
          <div>
            <p className="text-sm font-bold">{activeChat.fullName}</p>
            <p className="text-xs text-emerald-500">
              {activeChat.online ? 'Active now' : `@${activeChat.username}`}
            </p>
          </div>
        </div>

        {/* Message Bubbles */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {activeChat.messages.map((m) => (
            <div
              key={m.id}
              className={`flex flex-col max-w-[72%] ${
                m.sender === 'me' ? 'ml-auto items-end' : 'mr-auto items-start'
              }`}
            >
              <div
                className={`px-4 py-2.5 rounded-2xl text-sm ${
                  m.sender === 'me'
                    ? 'bg-sky-500 text-white rounded-br-sm'
                    : darkMode
                    ? 'bg-zinc-800 text-zinc-100 rounded-bl-sm'
                    : 'bg-zinc-100 text-zinc-900 rounded-bl-sm'
                }`}
              >
                {m.text}
              </div>
              <span className="text-[10px] text-zinc-400 mt-1 px-1">{m.time}</span>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Message Composer */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSendMessage(activeChat.id, messageInput);
            setMessageInput('');
          }}
          className="p-3 border-t border-zinc-200 dark:border-zinc-800 flex items-center gap-2"
        >
          <input
            type="text"
            value={messageInput}
            onChange={(e) => setMessageInput(e.target.value)}
            placeholder="Message..."
            className={`flex-1 px-4 py-2.5 rounded-full text-sm outline-none ${
              darkMode ? 'bg-zinc-900 text-white' : 'bg-zinc-100 text-zinc-900'
            }`}
          />
          <button
            type="submit"
            className="px-4 py-2 rounded-full bg-sky-500 hover:bg-sky-600 text-white text-sm font-semibold"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
}

// --- PROFILE VIEW ---
function ProfileView({ user, posts, darkMode, onOpenEdit, onOpenCreate, onSelectPost }) {
  const [subTab, setSubTab] = useState('posts'); // 'posts' | 'saved'

  const userPosts = posts.filter((p) => p.username === user.username);
  const savedPosts = posts.filter((p) => p.saved);
  const displayedPosts = subTab === 'posts' ? userPosts : savedPosts;

  return (
    <div className="max-w-4xl mx-auto px-4 pt-6 md:pt-10">
      {/* Profile Header */}
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 sm:gap-12 pb-8 border-b border-zinc-200 dark:border-zinc-800">
        <div className="p-1 rounded-full bg-gradient-to-tr from-amber-400 via-rose-500 to-purple-600 shrink-0">
          <img
            src={user.avatar}
            alt={user.username}
            className={`w-24 h-24 sm:w-36 sm:h-36 rounded-full object-cover border-4 ${
              darkMode ? 'border-black' : 'border-white'
            }`}
          />
        </div>

        <div className="flex-1 text-center sm:text-left space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="flex items-center justify-center sm:justify-start gap-1.5">
              <h1 className="text-xl font-semibold">{user.username}</h1>
              {user.verified && <CheckCircle2 className="w-4 h-4 text-sky-500" />}
            </div>
            <div className="flex items-center justify-center gap-2">
              <button
                onClick={onOpenEdit}
                className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition ${
                  darkMode
                    ? 'bg-zinc-800 hover:bg-zinc-700 text-white'
                    : 'bg-zinc-100 hover:bg-zinc-200 text-zinc-900'
                }`}
              >
                Edit profile
              </button>
              <button
                onClick={onOpenCreate}
                className="px-4 py-1.5 rounded-lg text-xs font-semibold bg-sky-500 hover:bg-sky-600 text-white"
              >
                + New post
              </button>
            </div>
          </div>

          {/* Stats Row */}
          <div className="flex items-center justify-center sm:justify-start gap-8 text-sm">
            <div>
              <span className="font-bold">{userPosts.length}</span>{' '}
              <span className="text-zinc-500">posts</span>
            </div>
            <div>
              <span className="font-bold">{user.followers.toLocaleString()}</span>{' '}
              <span className="text-zinc-500">followers</span>
            </div>
            <div>
              <span className="font-bold">{user.following}</span>{' '}
              <span className="text-zinc-500">following</span>
            </div>
          </div>

          {/* Bio */}
          <div className="text-sm whitespace-pre-line leading-relaxed">
            <p className="font-semibold">{user.fullName}</p>
            <p className={darkMode ? 'text-zinc-300' : 'text-zinc-700'}>{user.bio}</p>
          </div>
        </div>
      </div>

      {/* Posts / Saved Tabs */}
      <div className="flex justify-center gap-12">
        <button
          onClick={() => setSubTab('posts')}
          className={`flex items-center gap-2 py-3.5 text-xs font-bold uppercase tracking-wider border-t-2 transition ${
            subTab === 'posts'
              ? darkMode
                ? 'border-white text-white'
                : 'border-black text-black'
              : 'border-transparent text-zinc-500'
          }`}
        >
          <Grid className="w-4 h-4" /> Posts
        </button>
        <button
          onClick={() => setSubTab('saved')}
          className={`flex items-center gap-2 py-3.5 text-xs font-bold uppercase tracking-wider border-t-2 transition ${
            subTab === 'saved'
              ? darkMode
                ? 'border-white text-white'
                : 'border-black text-black'
              : 'border-transparent text-zinc-500'
          }`}
        >
          <Bookmark className="w-4 h-4" /> Saved
        </button>
      </div>

      {/* Grid Display */}
      {displayedPosts.length === 0 ? (
        <div className="py-16 text-center text-zinc-500 text-sm">
          No {subTab} posts yet.
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-1 sm:gap-4 pb-10">
          {displayedPosts.map((post) => (
            <div
              key={post.id}
              onClick={() => onSelectPost(post)}
              className="relative aspect-square group cursor-pointer overflow-hidden bg-zinc-900 rounded-sm"
            >
              <img
                src={post.images[0]}
                alt={post.caption}
                style={{ filter: post.filter || 'none' }}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-5 text-white text-sm font-bold">
                <span className="flex items-center gap-1">
                  <Heart className="w-4 h-4 fill-white" /> {post.likes}
                </span>
                <span className="flex items-center gap-1">
                  <MessageCircle className="w-4 h-4 fill-white" /> {post.comments.length}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// --- POST DETAIL MODAL ---
function PostDetailModal({ post, darkMode, onClose, onLike, onComment }) {
  const [text, setText] = useState('');

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-4xl rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2 max-h-[88vh] shadow-2xl border ${
          darkMode ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-white border-zinc-200 text-zinc-900'
        }`}
      >
        <div className="bg-black flex items-center justify-center aspect-square md:aspect-auto">
          <img
            src={post.images[0]}
            alt={post.caption}
            style={{ filter: post.filter || 'none' }}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex flex-col justify-between p-4 max-h-[55vh] md:max-h-[88vh]">
          <div className="flex items-center justify-between pb-3 border-b border-zinc-200 dark:border-zinc-800">
            <div className="flex items-center gap-2.5">
              <img
                src={post.userAvatar}
                alt={post.username}
                className="w-8 h-8 rounded-full object-cover"
              />
              <div>
                <p className="text-sm font-bold">{post.username}</p>
                {post.location && <p className="text-[11px] text-zinc-500">{post.location}</p>}
              </div>
            </div>
            <button onClick={onClose} className="p-1 hover:opacity-70">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto py-3 space-y-3 text-sm">
            <p>
              <span className="font-bold mr-1.5">{post.username}</span>
              {post.caption}
            </p>
            {post.comments.map((c) => (
              <p key={c.id}>
                <span className="font-bold mr-1.5">{c.username}</span>
                {c.text}
              </p>
            ))}
          </div>

          <div className="pt-3 border-t border-zinc-200 dark:border-zinc-800 space-y-2.5">
            <div className="flex items-center gap-4">
              <button onClick={onLike}>
                <Heart
                  className={`w-6 h-6 ${post.liked ? 'fill-rose-500 text-rose-500' : ''}`}
                />
              </button>
              <span className="text-sm font-bold">{post.likes.toLocaleString()} likes</span>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!text.trim()) return;
                onComment(text);
                setText('');
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Add a comment..."
                className="flex-1 bg-transparent text-sm outline-none"
              />
              <button type="submit" className="text-xs font-bold text-sky-500">
                Post
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- EDIT PROFILE MODAL ---
function EditProfileModal({ user, darkMode, onClose, onSave }) {
  const [fullName, setFullName] = useState(user.fullName);
  const [username, setUsername] = useState(user.username);
  const [bio, setBio] = useState(user.bio);

  return (
    <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
      <div
        className={`w-full max-w-md rounded-2xl p-6 space-y-4 border ${
          darkMode ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-white border-zinc-200 text-zinc-900'
        }`}
      >
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold">Edit Profile</h3>
          <button onClick={onClose}>
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-3 text-sm">
          <div>
            <label className="block text-xs text-zinc-500 mb-1">Name</label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className={`w-full px-3 py-2 rounded-lg outline-none ${
                darkMode ? 'bg-zinc-800' : 'bg-zinc-100'
              }`}
            />
          </div>
          <div>
            <label className="block text-xs text-zinc-500 mb-1">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className={`w-full px-3 py-2 rounded-lg outline-none ${
                darkMode ? 'bg-zinc-800' : 'bg-zinc-100'
              }`}
            />
          </div>
          <div>
            <label className="block text-xs text-zinc-500 mb-1">Bio</label>
            <textarea
              rows={3}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className={`w-full px-3 py-2 rounded-lg outline-none resize-none ${
                darkMode ? 'bg-zinc-800' : 'bg-zinc-100'
              }`}
            />
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-xs font-semibold text-zinc-500"
          >
            Cancel
          </button>
          <button
            onClick={() => onSave({ fullName, username, bio })}
            className="px-4 py-2 rounded-lg text-xs font-semibold bg-sky-500 hover:bg-sky-600 text-white"
          >
            Save changes
          </button>
        </div>
      </div>
    </div>
  );
}