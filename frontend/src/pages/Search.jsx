import { useState, useEffect, useCallback } from "react";
import { FiSearch, FiArrowLeft, FiPlay } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { songsAPI } from "../services/api";
import Navigation from "../components/Navigation";
import NowPlaying from "../components/Nowplaying";
import useAudio from "../hooks/useAudio";

const Search = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [recommended, setRecommended] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const navigate = useNavigate();

  const { currentSong, isPlaying, togglePlay, playSong } = useAudio();

  // ---------- Recommended Songs ----------
  useEffect(() => {
    const fav = JSON.parse(localStorage.getItem("favorites")) || [];
    const recent = JSON.parse(localStorage.getItem("recentSongs")) || [];

    const combined = [...fav, ...recent];

    const unique = combined.filter(
      (song, index, self) =>
        index === self.findIndex((s) => s._id === song._id)
    );

    setRecommended(unique.slice(0, 5));
  }, []);

  const handlePlaySong = (song) => {
    if (currentSong && currentSong._id === song._id) {
      togglePlay();
    } else {
      playSong(song, recommended);
    }
  };

  // ---------- Search ----------
  const handleSearch = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await songsAPI.searchSongs(searchQuery);
      setSearchResults(response.data.songs || []);
    } catch {
      setError("Failed to fetch search results.");
    } finally {
      setIsLoading(false);
    }
  }, [searchQuery]);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      if (searchQuery.trim().length >= 2) {
        handleSearch();
      } else {
        setSearchResults([]);
      }
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery, handleSearch]);

  return (
    <div className="page-bg pb-28">

      {/* Header */}
      <div
        className="
        flex items-center p-4
        bg-white/70 dark:bg-gray-900/70
        backdrop-blur-md
        border-b border-white/40 dark:border-gray-700
        "
      >
        <button
          onClick={() => navigate("/")}
          className="mr-2 p-2 rounded-full hover:bg-indigo-100 dark:hover:bg-gray-700"
        >
          <FiArrowLeft className="text-gray-600  dark:text-gray-300 size={22}" />
        </button>

        <div
          className="
          flex-1 flex items-center
          bg-white dark:bg-gray-800
          rounded-full px-4 py-2
          "
        >
          <FiSearch className="text-gray-800  dark:text-gray-300 mr-2" />
          <input type="text" placeholder="Find in music" className=" bg-transparent outline-none w-full
            text-gray-800 dark:text-white
            "
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Recommended */}
  {/* Recommended */}
{searchQuery.trim().length === 0 && recommended.length > 0 && (
  <div className="px-4 py-4">

    <h2 className="font-semibold text-lg mb-3 text-white">
      Recommended For You 🎧
    </h2>

    <ul className="space-y-3">
      {recommended.map((song) => (
        <li
          key={song._id}
          onClick={() => handlePlaySong(song)}
          className="
          flex items-center gap-3 p-3
          bg-white/90 dark:bg-gray-800
          rounded-xl shadow cursor-pointer
          hover:scale-[1.01]
          transition
          "
        >
          <img
            src={song.poster || "https://via.placeholder.com/40"}
            alt={song.title}
            className="w-12 h-12 object-cover rounded-md"
          />

          <div>
            <p className="font-medium text-gray-900 dark:text-white">
              {song.title}
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-300">
              {song.artist}
            </p>
          </div>
        </li>
      ))}
    </ul>

  </div>
)}

      {/* Results */}
      <div className="px-4 py-4">

        {isLoading ? (
          <div className="flex justify-center py-6">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
          </div>
        ) : error ? (
          <div className="text-red-500 text-center py-4">{error}</div>
        ) : searchResults.length > 0 ? (
          <div>
            <h2 className="font-semibold text-lg mb-3 text-white">
              Search Results
            </h2>

            <ul className="space-y-3">
              {searchResults.map((song) => (
                <li
                  key={song._id}
                  onClick={() => handlePlaySong(song)}
                  className="
                  flex items-center gap-3 p-3
                  bg-white/90 dark:bg-gray-800
                  rounded-xl shadow cursor-pointer
                  "
                >
                  <img
                    src={song.poster || "https://via.placeholder.com/40"}
                    alt={song.title}
                    className="w-12 h-12 object-cover rounded-md"
                  />

                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {song.title}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-300">
                      {song.artist}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ) : searchQuery.trim().length >= 2 ? (
          <div className="text-white text-center py-4">
            No results found
          </div>
        ) : (
          <div className="text-white text-center py-4">
            Start typing to search
          </div>
        )}

      </div>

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
};

export default Search;