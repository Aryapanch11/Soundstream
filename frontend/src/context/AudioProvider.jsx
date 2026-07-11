import { useState, useRef, useEffect } from "react";
import PropTypes from "prop-types";
import AudioContext from "./AudioContext";

export function AudioProvider({ children }) {
  const audioRef = useRef(new Audio());

  const [currentSong, setCurrentSong] = useState(null);
  const [queue, setQueue] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);

  // 🔐 Stop when logout
  useEffect(() => {
    const handleStorageChange = () => {
      const token = localStorage.getItem("token");
      if (!token) {
        resetAudio();
      }
    };

    window.addEventListener("storage", handleStorageChange);

    if (!localStorage.getItem("token")) {
      resetAudio();
    }

    return () =>
      window.removeEventListener("storage", handleStorageChange);
  }, []);

  // 🎵 Load new song
  useEffect(() => {
    if (!currentSong) return;

    audioRef.current.src = currentSong.audio;
    audioRef.current.load();
    play();
  }, [currentSong]);

  // 🎧 Audio listeners
  useEffect(() => {
    const audio = audioRef.current;

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
    };

    const handleLoadedMetadata = () => {
      setDuration(audio.duration || 0);
    };

    const handleEnded = () => {
      playNext(); // ✅ Auto next
    };

    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("loadedmetadata", handleLoadedMetadata);
    audio.addEventListener("ended", handleEnded);

    return () => {
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener(
        "loadedmetadata",
        handleLoadedMetadata
      );
      audio.removeEventListener("ended", handleEnded);
    };
  }, [queue, currentIndex]);

  // ▶ Play
  const play = () => {
    const promise = audioRef.current.play();

    if (promise !== undefined) {
      promise
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  };

  // ⏸ Pause
  const pause = () => {
    audioRef.current.pause();
    setIsPlaying(false);
  };

  const togglePlay = () => {
    isPlaying ? pause() : play();
  };

  const seek = (time) => {
    audioRef.current.currentTime = time;
    setCurrentTime(time);
  };

  // 🎶 Play song with queue
  const playSong = (song, songsList = []) => {
    if (songsList.length) {
      setQueue(songsList);

      const index = songsList.findIndex(
        (s) => s._id === song._id
      );

      setCurrentIndex(index >= 0 ? index : 0);
    }

    setCurrentSong(song);
  };

  // ⏭ Next
  const playNext = () => {
    if (!queue.length) return;

    const nextIndex = (currentIndex + 1) % queue.length;
    setCurrentIndex(nextIndex);
    setCurrentSong(queue[nextIndex]);
  };

  // ⏮ Previous
  const playPrevious = () => {
    if (!queue.length) return;

    const prevIndex =
      (currentIndex - 1 + queue.length) % queue.length;

    setCurrentIndex(prevIndex);
    setCurrentSong(queue[prevIndex]);
  };

  const resetAudio = () => {
    pause();
    setCurrentSong(null);
    setQueue([]);
    setCurrentTime(0);
    setDuration(0);
    audioRef.current.src = "";
  };

  const contextValue = {
    currentSong,
    isPlaying,
    duration,
    currentTime,
    togglePlay,
    seek,
    playSong,      // ✅ IMPORTANT
    playNext,      // ✅ IMPORTANT
    playPrevious,  // ✅ IMPORTANT
    resetAudio,
  };

  return (
    <AudioContext.Provider value={contextValue}>
      {children}
    </AudioContext.Provider>
  );
}

AudioProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export default AudioProvider;