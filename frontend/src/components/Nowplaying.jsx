// components/NowPlaying.jsx
import { FiPlay, FiPause, FiSkipForward, FiSkipBack } from 'react-icons/fi';
import useAudio from '../hooks/useAudio';

const NowPlaying = () => {
  const { 
    currentSong, 
    isPlaying, 
    togglePlay, 
    duration, 
    currentTime,
    seek 
  } = useAudio();

  // Format time from seconds to MM:SS
  const formatTime = (time) => {
    if (isNaN(time)) return '0:00';
    
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60).toString().padStart(2, '0');
    return `${minutes}:${seconds}`;
  };

  // Calculate progress percentage
  const progress = (currentTime / duration) * 100 || 0;

  // If no song is playing, don't render the component
  if (!currentSong) return null;

  return (
    <div className="bg-white border-t border-gray-200 p-3 shadow-lg">
      <div className="flex items-center">
        {/* Song Thumbnail */}
        <div className="h-12 w-12 bg-gray-200 rounded-md overflow-hidden mr-3">
          {currentSong.poster ? (
            <img 
              src={currentSong.poster} 
              alt={currentSong.title}
              className="h-full w-full object-cover" 
            />
          ) : (
            <div className="h-full w-full flex items-center justify-center bg-gray-100">
              <span className="text-xl">🎵</span>
            </div>
          )}
        </div>
        
        {/* Song Info */}
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-medium text-gray-900 truncate">{currentSong.title}</h3>
          <p className="text-xs text-gray-500 truncate">{currentSong.artist}</p>
        </div>
        
        {/* Playback Controls */}
        <div className="flex items-center">
          <button className="p-2 text-gray-600 hover:text-black">
            <FiSkipBack />
          </button>
          
          <button 
            onClick={togglePlay}
            className="p-2 mx-1 rounded-full bg-black text-white h-8 w-8 flex items-center justify-center"
          >
            {isPlaying ? <FiPause /> : <FiPlay className="ml-0.5" />}
          </button>
          
          <button className="p-2 text-gray-600 hover:text-black">
            <FiSkipForward />
          </button>
        </div>
      </div>
      
      {/* Progress Bar */}
      <div className="mt-2">
        <div className="flex items-center text-xs text-gray-500 mb-1">
          <span>{formatTime(currentTime)}</span>
          <span className="flex-1"></span>
          <span>{formatTime(duration)}</span>
        </div>
        <div 
          className="h-1 bg-gray-200 rounded cursor-pointer"
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const percent = (e.clientX - rect.left) / rect.width;
            seek(percent * duration);
          }}
        >
          <div 
            className="h-1 bg-black rounded" 
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default NowPlaying;
