import { Song } from "@/components/dashboard/songs/song-card";

export const DASHBOARD_TOPICS = [
  {
    id: 1,
    title: "Pomodoro",
    label: "pomodoro",
    href: "/dashboard/pomodoro",
  },
  {
    id: 2,
    title: "Songs",
    label: "songs",
    href: "/dashboard/songs",
  },
  {
    id: 3,
    title: "Friends",
    label: "friends",
    href: "/dashboard/friends",
  },
];

export const TIMES_PRESETS = [
  {
    label: "1 minutes",
    hours: 0,
    minutes: 1,
  },
  {
    label: "5 minutes",
    hours: 0,
    minutes: 5,
  },
  {
    label: "10 minutes",
    hours: 0,
    minutes: 10,
  },
  {
    label: "20 minutes",
    hours: 0,
    minutes: 20,
  },
  {
    label: "40 minutes",
    hours: 0,
    minutes: 40,
  },
  {
    label: "1 hour",
    hours: 1,
    minutes: 0,
  },
  {
    label: "1 hour 30 minutes",
    hours: 1,
    minutes: 30,
  },
  {
    label: "2 hours",
    hours: 2,
    minutes: 0,
  },
  {
    label: "3 hours",
    hours: 3,
    minutes: 0,
  },
  {
    label: "4 hours",
    hours: 4,
    minutes: 0,
  },
  {
    label: "5 hours",
    hours: 5,
    minutes: 0,
  },
  {
    label: "6 hours",
    hours: 6,
    minutes: 0,
  },
  {
    label: "8 hours",
    hours: 8,
    minutes: 0,
  },
];

export const MUSIC_PRESETS = [
  {
    title: "Alone",
    href: "/musics/alone-music.mp3",
  },
];

export const healthTips = [
  "Take a deep breath and stretch your arms.",
  "Drink a glass of water.",
  "Close your eyes for 30 seconds and relax.",
  "Stand up and walk around a little.",
  "Do a quick neck stretch.",
  "Smile! It boosts your mood.",
  "Look away from the screen for 20 seconds.",
  "Do 5 jumping jacks to refresh yourself.",
  "Roll your shoulders back and relax.",
  "Have a light healthy snack 🍎.",
];

export const mockSongs: Song[] = [
  {
    id: "1",
    title: "Blinding Lights",
    artist: "The Weeknd",
    album: "After Hours",
    duration: "3:20",
    coverUrl:
      "https://images.pexels.com/photos/1387174/pexels-photo-1387174.jpeg?auto=compress&cs=tinysrgb&w=300",
    isFavorite: true,
    isPlaying: false,
  },
  {
    id: "2",
    title: "Watermelon Sugar",
    artist: "Harry Styles",
    album: "Fine Line",
    duration: "2:54",
    coverUrl:
      "https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=300",
    isFavorite: false,
    isPlaying: false,
  },
  {
    id: "3",
    title: "Levitating",
    artist: "Dua Lipa",
    album: "Future Nostalgia",
    duration: "3:23",
    coverUrl:
      "https://images.pexels.com/photos/1389429/pexels-photo-1389429.jpeg?auto=compress&cs=tinysrgb&w=300",
    isFavorite: true,
    isPlaying: false,
  },
  {
    id: "4",
    title: "Good 4 U",
    artist: "Olivia Rodrigo",
    album: "SOUR",
    duration: "2:58",
    coverUrl:
      "https://images.pexels.com/photos/1624496/pexels-photo-1624496.jpeg?auto=compress&cs=tinysrgb&w=300",
    isFavorite: false,
    isPlaying: false,
  },
  {
    id: "5",
    title: "Stay",
    artist: "The Kid LAROI & Justin Bieber",
    album: "Stay",
    duration: "2:21",
    coverUrl:
      "https://images.pexels.com/photos/1440727/pexels-photo-1440727.jpeg?auto=compress&cs=tinysrgb&w=300",
    isFavorite: true,
    isPlaying: false,
  },
  {
    id: "6",
    title: "Heat Waves",
    artist: "Glass Animals",
    album: "Dreamland",
    duration: "3:58",
    coverUrl:
      "https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=300",
    isFavorite: false,
    isPlaying: false,
  },
  {
    id: "7",
    title: "Peaches",
    artist: "Justin Bieber ft. Daniel Caesar & Giveon",
    album: "Justice",
    duration: "3:18",
    coverUrl:
      "https://images.pexels.com/photos/1699161/pexels-photo-1699161.jpeg?auto=compress&cs=tinysrgb&w=300",
    isFavorite: false,
    isPlaying: false,
  },
  {
    id: "8",
    title: "Industry Baby",
    artist: "Lil Nas X & Jack Harlow",
    album: "MONTERO",
    duration: "3:32",
    coverUrl:
      "https://images.pexels.com/photos/1387174/pexels-photo-1387174.jpeg?auto=compress&cs=tinysrgb&w=300",
    isFavorite: true,
    isPlaying: false,
  },
  {
    id: "9",
    title: "Anti-Hero",
    artist: "Taylor Swift",
    album: "Midnights",
    duration: "3:20",
    coverUrl:
      "https://images.pexels.com/photos/1389429/pexels-photo-1389429.jpeg?auto=compress&cs=tinysrgb&w=300",
    isFavorite: false,
    isPlaying: false,
  },
  {
    id: "10",
    title: "As It Was",
    artist: "Harry Styles",
    album: "Harrys House",
    duration: "2:47",
    coverUrl:
      "https://images.pexels.com/photos/1624496/pexels-photo-1624496.jpeg?auto=compress&cs=tinysrgb&w=300",
    isFavorite: true,
    isPlaying: false,
  },
];

export const getTrendingSongs = (): Song[] => {
  return mockSongs.slice(0, 8);
};

export const searchSongs = (query: string): Song[] => {
  if (!query.trim()) return [];

  return mockSongs.filter(
    (song) =>
      song.title.toLowerCase().includes(query.toLowerCase()) ||
      song.artist.toLowerCase().includes(query.toLowerCase()) ||
      song.album.toLowerCase().includes(query.toLowerCase())
  );
};

export const getFavoriteSongs = (): Song[] => {
  return mockSongs.filter((song) => song.isFavorite);
};
