import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  FiSearch,
  FiPlay,
  FiPause,
  FiMoon,
  FiSun,
  FiUser,
} from "react-icons/fi";
import { songsAPI } from "../services/api";
import Navigation from "../components/Navigation";
import NowPlaying from "../components/Nowplaying";
import useAudio from "../hooks/useAudio";
import { useTheme } from "../context/ThemeContext";

export default function Home() {
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();
  const { darkMode, setDarkMode } = useTheme();
  const { currentSong, isPlaying, togglePlay, playSong } = useAudio();

  useEffect(() => {
    const fetchSongs = async () => {
      try {
        const response = await songsAPI.getAllSongs();

        if (response.data?.songs) setSongs(response.data.songs);
        else if (Array.isArray(response.data)) setSongs(response.data);
        else setSongs([]);
      } catch {
        console.log("Failed to load songs");
      } finally {
        setLoading(false);
      }
    };

    fetchSongs();
  }, []);

  const handlePlaySong = (song) => {
    if (currentSong && currentSong._id === song._id) {
      togglePlay();
    } else {
      playSong(song, songs);
    }
  };

  // ---------- Horizontal Row Component ----------
const Row = ({ title, items }) => (
  <section className="w-full">

    <div className="max-w-7xl mx-auto px-6">

      {/* Header */}
      <div className="flex justify-between items-center mb-5">
        <h2 className="
        text-2xl font-bold
        bg-gradient-to-r from-white to-purple-300
        bg-clip-text text-transparent
        ">
          {title}
        </h2>

        <button className="text-sm text-gray-300 hover:text-white">
          Show All
        </button>
      </div>

      {/* Cards */}
      <div className="flex gap-6 overflow-x-auto scrollbar-hide pb-6">

        {items.map((item, i) => (
          <div
            key={i}
            className="
            min-w-[220px]
            bg-gradient-to-br from-slate-800 to-slate-900
            rounded-xl p-5
            shadow-lg hover:shadow-purple-500/30
            hover:-translate-y-2
            transition-all duration-300
            cursor-pointer group
            "
          >

            <div className="relative h-36 rounded-lg overflow-hidden mb-4">

              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
              />

            </div>

            <p className="font-semibold text-white text-base">
              {item.name}
            </p>

            <p className="text-sm text-gray-400">
              {item.desc}
            </p>

          </div>
        ))}

      </div>

    </div>
  </section>
);

  // ---------- Dummy Data ----------
  const playlists = [
    { name: "Favorites", desc: "12 songs", image: "https://picsum.photos/200?1" },
    { name: "Workout", desc: "8 songs", image: "https://picsum.photos/200?2" },
    { name: "Chill", desc: "15 songs", image: "https://picsum.photos/200?3" },
    { name: "Party", desc: "10 songs", image: "https://picsum.photos/200?4" },
    { name: "Focus", desc: "9 songs", image: "https://picsum.photos/200?5" },
  ];

  const recent = [
    { name: "Night Vibes", desc: "Recently played", image: "https://picsum.photos/200?6" },
    { name: "Morning Mood", desc: "Recently played", image: "https://picsum.photos/200?7" },
    { name: "Relax Beats", desc: "Recently played", image: "https://picsum.photos/200?8" },
  ];

  const trending = [
    { name: "Top Hits", desc: "Trending now", image: "https://picsum.photos/200?9" },
    { name: "Viral Songs", desc: "Hot right now", image: "https://picsum.photos/200?10" },
    { name: "New Releases", desc: "Latest songs", image: "https://picsum.photos/200?11" },
  ];

  return (
    <div className="page-bg flex flex-col pb-32">

      {/* Header */}
      <header className="sticky top-0 z-20 backdrop-blur-md
      bg-white/70 dark:bg-gray-900/70
      border-b border-white/40 dark:border-gray-700">

        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">

          <h1 className="text-2xl font-extrabold text-gray-900 dark:text-white">
            Next<span className="text-indigo-600">Tune</span>
          </h1>

          <div className="flex items-center gap-3">

            {/* Theme */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full  hover:bg-indigo-100 dark:hover:bg-gray-300"
            >
              {darkMode ? (
                  <FiSun className="text-yellow-400" />
                    ) : (
              <FiMoon className="text-indigo-600 dark:text-white" />
           )}
            </button>

            {/* Search */}
            <button
              onClick={() => navigate("/search")}
              className="p-2 rounded-full hover:bg-indigo-100 dark:hover:bg-gray-300"
            >
              <FiSearch className="text-blue-400 dark:text-white" />
            </button>

            {/* Profile */}
            <button
              onClick={() => navigate("/profile")}
              className="w-9 h-9 rounded-full bg-indigo-600 flex items-center justify-center text-white"
            >
              <FiUser />
            </button>

          </div>
        </div>
      </header>

      {/* Welcome Card */}
     <div className="
max-w-md mx-auto bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl p-5 shadow-xl
   text-white flex items-center gap-4 ">

<div className="
w-12 h-12 rounded-full
bg-white/20 flex items-center justify-center
text-xl
">
👤
</div>

<div>
<h2 className="font-semibold text-lg">
Welcome Back 👋
</h2>
<p className="text-sm opacity-80">
Enjoy your music
</p>
</div>

</div>

      {/* Spotify Sections */}
      <Row title="Your Playlists 🎧" items={playlists} />
      <Row title="Recently Played 🕒" items={recent} />
      <Row title="Trending Now 🔥" items={trending} />

      {/* Songs Grid */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-4">
        <h2 className="text-xl font-semibold mb-4 text-white">
          Explore Songs 🎶
        </h2>

        {!loading && songs.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">

            {songs.map((song) => {
              const isCurrentSong =
                currentSong && currentSong._id === song._id;

              const isCurrentlyPlaying =
                isCurrentSong && isPlaying;

              return (
                <div
                  key={song._id}
                  onClick={() => handlePlaySong(song)}
                  className="group bg-white/90 dark:bg-gray-800
                  rounded-2xl overflow-hidden shadow-md
                  hover:shadow-xl transition cursor-pointer"
                >
                  <div className="relative aspect-square">

                    <img
                      src={song.poster || "https://via.placeholder.com/300"}
                      alt={song.title}
                      className="w-full h-full object-cover"
                    />

                    <div className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/40 transition">
                      {isCurrentlyPlaying ? (
                        <FiPause className="text-white text-3xl" />
                      ) : (
                        <FiPlay className="text-white text-3xl" />
                      )}
                    </div>

                  </div>

                  <div className="p-3 text-center">
                    <h3 className="font-semibold text-gray-800 dark:text-white text-sm truncate">
                      {song.title}
                    </h3>

                    <p className="text-gray-500 dark:text-gray-300 text-xs truncate">
                      {song.artist || "Unknown Artist"}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* Now Playing */}
      <div className="fixed bottom-16 left-0 right-0 z-30">
        <NowPlaying />
      </div>

      {/* Navigation */}
      <div className="fixed bottom-0 left-0 right-0 z-40">
        <Navigation />
      </div>

    </div>
  );
}