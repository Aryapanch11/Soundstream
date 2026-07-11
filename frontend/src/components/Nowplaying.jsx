// components/NowPlaying.jsx

import { useState } from "react";
import {
  FiPlay,
  FiPause,
  FiSkipForward,
  FiSkipBack,
  FiHeart,
} from "react-icons/fi";
import { FaHeart } from "react-icons/fa";
import useAudio from "../hooks/useAudio";
import { motion } from "framer-motion";

const NowPlaying = () => {
  const {
    currentSong,
    isPlaying,
    togglePlay,
    duration,
    currentTime,
    seek,
    playNext,
    playPrevious,
  } = useAudio();

  // ❤️ Favorites state
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("favorites");
    return saved ? JSON.parse(saved) : [];
  });

  const toggleFavorite = () => {
    if (!currentSong) return;

    let updated;

    if (favorites.find((s) => s._id === currentSong._id)) {
      updated = favorites.filter((s) => s._id !== currentSong._id);
    } else {
      updated = [...favorites, currentSong];
    }

    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  const isFavorite =
    currentSong &&
    favorites.find((s) => s._id === currentSong._id);

  // Format time
  const formatTime = (time) => {
    if (isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60)
      .toString()
      .padStart(2, "0");
    return `${minutes}:${seconds}`;
  };

  const progress = (currentTime / duration) * 100 || 0;

  if (!currentSong) return null;

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 120, damping: 12 }}
      className="
        bg-white/80 dark:bg-gray-900/90
        backdrop-blur-md
        border-t border-gray-200 dark:border-gray-700
        p-3 px-4
        shadow-[0_-4px_15px_rgba(0,0,0,0.05)]
      "
    >
      <div className="flex items-center gap-3">

        {/* Thumbnail */}
        <div className="h-12 w-12 bg-gray-200 rounded-xl overflow-hidden shadow-sm">
          {currentSong.poster ? (
            <motion.img
              src={currentSong.poster}
              alt={currentSong.title}
              className="h-full w-full object-cover"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            />
          ) : (
            <div className="h-full w-full flex items-center justify-center bg-gray-100 text-xl">
              🎵
            </div>
          )}
        </div>

        {/* Song Info */}
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white truncate">
            {currentSong.title}
          </h3>
          <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
            {currentSong.artist || "Unknown Artist"}
          </p>
        </div>

        {/* ❤️ Favorite */}
        <button
          onClick={toggleFavorite}
          className="p-2 rounded-full hover:scale-110 transition"
        >
          {isFavorite ? (
            <FaHeart className="text-pink-500 text-lg" />
          ) : (
            <FiHeart className="text-gray-600 dark:text-gray-300 text-lg" />
          )}
        </button>

        {/* Controls */}
        <div className="flex items-center gap-2">

          <button
            onClick={playPrevious}
            className="p-2 rounded-full text-gray-600 dark:text-gray-300 hover:text-indigo-600 transition"
          >
            <FiSkipBack size={18} />
          </button>

          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={togglePlay}
            className="p-3 rounded-full bg-indigo-600 text-white hover:bg-indigo-700 shadow-md flex items-center justify-center"
          >
            {isPlaying ? (
              <FiPause size={18} />
            ) : (
              <FiPlay size={18} />
            )}
          </motion.button>

          <button
            onClick={playNext}
            className="p-2 rounded-full text-gray-600 dark:text-gray-300 hover:text-indigo-600 transition"
          >
            <FiSkipForward size={18} />
          </button>

        </div>
      </div>

      {/* Progress */}
      <div className="mt-3">
        <div className="flex justify-between text-[10px] text-gray-500 mb-1 font-medium">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>

        <div
          className="h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full cursor-pointer relative overflow-hidden"
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const percent =
              (e.clientX - rect.left) / rect.width;
            seek(percent * duration);
          }}
        >
          <motion.div
            className="absolute top-0 left-0 h-1.5 bg-indigo-600 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{
              ease: "linear",
              duration: 0.2,
            }}
          />
        </div>
      </div>
    </motion.div>
  );
};

export default NowPlaying;