import { useState, useEffect } from "react";
import { FiUser, FiArrowLeft, FiClock, FiPlay, FiPause } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import Navigation from "../components/Navigation";
import NowPlaying from "../components/Nowplaying";
import useAudio from "../hooks/useAudio";

export default function ProfilePage() {
  const navigate = useNavigate();
  const { currentSong, setCurrentSong, isPlaying, togglePlay } = useAudio();

  const [history, setHistory] = useState(() => {
    const saved = localStorage.getItem("recentSongs");
    return saved ? JSON.parse(saved) : [];
  });

  const playSong = (song) => {
    if (currentSong && currentSong._id === song._id) {
      togglePlay();
    } else {
      setCurrentSong(song);
    }
  };

  useEffect(() => {
    if (currentSong) {
      setHistory((prev) => {
        const updated = [
          currentSong,
          ...prev.filter((s) => s._id !== currentSong._id),
        ].slice(0, 15);

        localStorage.setItem("recentSongs", JSON.stringify(updated));
        return updated;
      });
    }
  }, [currentSong]);

  return (
    <div className="page-bg pb-32">

      {/* Header */}
      <header className="
      sticky top-0 z-20 backdrop-blur-md
      bg-white/70 dark:bg-gray-900/70
      border-b border-white/40 dark:border-gray-700
      ">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="p-2 rounded-full hover:bg-indigo-100 dark:hover:bg-gray-700 transition"
          >
            <FiArrowLeft size={22} />
          </button>

          <h1 className="text-xl font-semibold text-gray-900 dark:text-white">
            Profile
          </h1>
        </div>
      </header>

      {/* Profile Card */}
      <section className="max-w-5xl mx-auto px-4 py-6">
        <div className="
        bg-white/90 dark:bg-gray-800
        text-gray-800 dark:text-white
        rounded-2xl p-6 shadow-md
        flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4
        ">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-indigo-600 flex items-center justify-center text-white text-2xl">
              <FiUser />
            </div>

            <div>
              <h2 className="text-lg font-semibold">Your Name</h2>
              <p className="text-sm text-gray-500 dark:text-gray-300">
                musiclover@email.com
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm">
              Edit Profile
            </button>
            <button className="bg-gray-200 dark:bg-gray-700 dark:text-white px-4 py-2 rounded-lg text-sm">
              Logout
            </button>
          </div>
        </div>
      </section>

      {/* Recently Played */}
      <section className="max-w-5xl mx-auto px-4 pb-6">
        <div className="flex items-center gap-2 mb-4 text-white">
          <FiClock />
          <h2 className="text-xl font-semibold">Recently Played</h2>
        </div>

        {history.length === 0 ? (
          <p className="text-white opacity-80">No songs played yet 🎵</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {history.map((song) => {
              const isCurrent = currentSong && currentSong._id === song._id;
              const isCurrentlyPlaying = isCurrent && isPlaying;

              return (
                <div
                  key={song._id}
                  onClick={() => playSong(song)}
                  className="
                  group
                  bg-white/90 dark:bg-gray-800
                  text-gray-800 dark:text-white
                  rounded-xl p-3 shadow hover:shadow-lg
                  transition cursor-pointer flex gap-3
                  "
                >
                  <div className="w-16 h-16 rounded-lg overflow-hidden">
                    <img
                      src={song.poster || "https://via.placeholder.com/150"}
                      alt={song.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1">
                    <p className="font-semibold truncate">
                      {song.title}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-300 truncate">
                      {song.artist || "Unknown Artist"}
                    </p>
                  </div>

                  <div className="flex items-center">
                    {isCurrentlyPlaying ? <FiPause /> : <FiPlay />}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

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