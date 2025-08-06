import { useState, useRef, useEffect } from 'react';
import PropTypes from 'prop-types';
import AudioContext from './AudioContext';

export function AudioProvider({ children }) {
  const [currentSong, setCurrentSong] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const audioRef = useRef(new Audio());

  // Handle song changes
  // Monitor authentication status
  useEffect(() => {
    const handleStorageChange = () => {
      const token = localStorage.getItem('token');
      if (!token) {
        // If token is removed (user logged out), stop playback
        pause();
        setCurrentSong(null);
      }
    };

    // Listen for storage changes
    window.addEventListener('storage', handleStorageChange);
    
    // Initial check
    if (!localStorage.getItem('token')) {
      pause();
      setCurrentSong(null);
    }

    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  useEffect(() => {
    if (currentSong) {
      // Check for token before playing
      if (!localStorage.getItem('token')) {
        return;
      }
      audioRef.current.src = currentSong.audio;
      audioRef.current.load();
      play();
    }
  }, [currentSong]);

  // Set up audio event listeners
  useEffect(() => {
    const audio = audioRef.current;
    
    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
    };
    
    const handleLoadedMetadata = () => {
      setDuration(audio.duration);
    };
    
    const handleEnded = () => {
      setIsPlaying(false);
      setCurrentTime(0);
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('ended', handleEnded);
    };
  }, []);

  const play = () => {
    const playPromise = audioRef.current.play();
    
    // Handle play() promise to avoid uncaught rejection errors
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsPlaying(true);
        })
        .catch(error => {
          console.error("Playback error:", error);
          setIsPlaying(false);
        });
    }
  };

  const pause = () => {
    audioRef.current.pause();
    setIsPlaying(false);
  };

  const togglePlay = () => {
    if (isPlaying) {
      pause();
    } else {
      play();
    }
  };

  const seek = (time) => {
    audioRef.current.currentTime = time;
    setCurrentTime(time);
  };

  const resetAudio = () => {
    pause();
    setCurrentSong(null);
    setCurrentTime(0);
    setDuration(0);
    audioRef.current.src = '';
  };

  // Audio context value
  const contextValue = {
    currentSong,
    setCurrentSong,
    isPlaying,
    setIsPlaying,
    duration,
    currentTime,
    togglePlay,
    seek,
    play,
    pause,
    resetAudio
  };

  return (
    <AudioContext.Provider value={contextValue}>
      {children}
    </AudioContext.Provider>
  );
}

// Add proper prop types validation
AudioProvider.propTypes = {
  children: PropTypes.node.isRequired
};

export default AudioProvider;