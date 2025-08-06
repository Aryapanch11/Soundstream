import { useState, useEffect, useCallback } from 'react';
import { FiSearch, FiArrowLeft } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { songsAPI } from '../services/api';
import Navigation from '../components/Navigation';
import NowPlaying from '../components/NowPlaying';

const Search = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  // Fix: Use useCallback to memoize handleSearch
  const handleSearch = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await songsAPI.searchSongs(searchQuery);
      setSearchResults(response.data.songs || []);
    } catch (err) {
      console.error("Search error:", err);
      setError("Failed to fetch search results. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }, [searchQuery]); // Include searchQuery as a dependency

  // Now handleSearch is stable between renders when searchQuery is the same
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      if (searchQuery.trim().length >= 2) {
        handleSearch();
      } else {
        setSearchResults([]);
      }
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery, handleSearch]); // Fix: Added handleSearch as dependency

  return (
    <div className="min-h-screen bg-white pb-28">
      {/* Header */}
      <div className="flex items-center p-4">
        <button 
          onClick={() => navigate('/')}
          className="mr-2"
        >
          <FiArrowLeft size={24} />
        </button>
        <div className="flex-1 flex items-center bg-gray-100 rounded-full px-4 py-2">
          <FiSearch className="text-gray-500 mr-2" />
          <input
            type="text"
            placeholder="Find in music"
            className="bg-transparent outline-none w-full text-gray-800"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Search Results */}
      <div className="px-4">
        {isLoading ? (
          <div className="flex justify-center py-6">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
          </div>
        ) : error ? (
          <div className="text-red-500 text-center py-4">{error}</div>
        ) : searchResults.length > 0 ? (
          <div className="pb-4">
            <h2 className="font-semibold text-lg mb-2">Search Results</h2>
            <ul className="divide-y">
              {searchResults.map((song) => (
                <li key={song._id} className="py-3">
                  <div className="flex items-center">
                    <img 
                      src={song.poster || 'https://via.placeholder.com/40'} 
                      alt={song.title}
                      className="w-12 h-12 object-cover rounded-md" 
                    />
                    <div className="ml-3">
                      <p className="font-medium text-gray-900">{song.title}</p>
                      <p className="text-sm text-gray-500">{song.artist}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ) : searchQuery.trim().length >= 2 ? (
          <div className="text-gray-500 text-center py-4">No results found</div>
        ) : (
          <div className="text-gray-500 text-center py-4">Start typing to search</div>
        )}
      </div>

      {/* Fixed Now Playing Bar */}
      <div className="fixed bottom-16 w-full px-4 z-20">
        <NowPlaying />
      </div>

      {/* Fixed Bottom Navigation */}
      <div className="fixed bottom-0 w-full z-10">
        <Navigation />
      </div>
    </div>
  );
};

export default Search;
