import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiSearch, FiPlay, FiPause } from 'react-icons/fi';
import { songsAPI } from '../services/api';
import Navigation from '../components/Navigation';
import NowPlaying from '../components/NowPlaying';
import useAudio from '../hooks/useAudio';

export default function Home() {
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const { currentSong, setCurrentSong, isPlaying, togglePlay } = useAudio();

  // Fetch all songs when component mounts
  useEffect(() => {
    const fetchSongs = async () => {
      try {
        setLoading(true);
        const response = await songsAPI.getAllSongs();
        
        console.log("Songs data:", response.data);
        
        if (response.data.songs) {
          setSongs(response.data.songs);
        } else if (Array.isArray(response.data)) {
          setSongs(response.data);
        } else {
          setSongs([]);
        }
      } catch (err) {
        console.error("Error fetching songs:", err);
        setError("Failed to load songs. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchSongs();
  }, []);

  const playSong = (song) => {
    // If the song is already playing, toggle play/pause
    if (currentSong && currentSong._id === song._id) {
      togglePlay();
    } else {
      // Otherwise, set the new song
      setCurrentSong(song);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white pb-24">
      {/* Header */}
      <div className="flex justify-between items-center px-4 py-4">
        <h1 className="text-2xl font-bold">SoundStream</h1>
        <button 
          onClick={() => navigate('/search')}
          aria-label="Search"
          className="p-2 hover:bg-gray-100 rounded-full"
        >
          <FiSearch className="text-xl" />
        </button>
      </div>

      {/* Content Section */}
      <div className="flex-1 px-4 pb-20">
        <h2 className="text-xl font-bold mb-4">All Songs</h2>
        
        {loading ? (
          <div className="flex justify-center items-center h-40">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-800"></div>
          </div>
        ) : error ? (
          <div className="p-4">
            <p className="text-red-500 text-center mb-4">{error}</p>
            <button 
              onClick={() => window.location.reload()}
              className="mx-auto block bg-black text-white py-2 px-4 rounded-lg"
            >
              Try Again
            </button>
          </div>
        ) : songs.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {songs.map((song) => {
              const isCurrentSong = currentSong && currentSong._id === song._id;
              const isCurrentlyPlaying = isCurrentSong && isPlaying;
              
              return (
                <div 
                  key={song._id} 
                  className="bg-white rounded-lg overflow-hidden shadow hover:shadow-md transition-shadow"
                  onClick={() => playSong(song)}
                >
                  <div className="relative pb-[100%] bg-gray-200">
                    {song.poster ? (
                      <img 
                        src={song.poster} 
                        alt={song.title}
                        className="absolute inset-0 w-full h-full object-cover" 
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
                        <span className="text-4xl">🎵</span>
                      </div>
                    )}
                    <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-0 hover:bg-opacity-30 transition-opacity">
                      {isCurrentlyPlaying ? (
                        <FiPause className="text-white text-3xl" />
                      ) : (
                        <FiPlay className="text-white text-3xl" />
                      )}
                    </div>
                    {isCurrentSong && (
                      <div className="absolute bottom-0 left-0 right-0 h-1 bg-black"></div>
                    )}
                  </div>
                  <div className="p-3">
                    <h3 className="font-medium text-sm truncate">{song.title}</h3>
                    <p className="text-gray-600 text-xs truncate">{song.artist}</p>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-10">
            <p className="text-gray-500 mb-4">No songs found</p>
            <button
              onClick={() => navigate('/upload')}
              className="bg-black text-white py-2 px-6 rounded-full"
            >
              Upload Your First Song
            </button>
          </div>
        )}
      </div>

      {/* Fixed Now Playing Bar */}
      <div className="fixed bottom-16 w-full">
        <NowPlaying />
      </div>

      {/* Fixed Bottom Navigation */}
      <div className="fixed bottom-0 w-full">
        <Navigation />
      </div>
    </div>
  );
}


