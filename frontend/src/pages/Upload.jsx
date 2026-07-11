import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";
import { songsAPI } from "../services/api";
import { motion } from "framer-motion";

function Upload() {
  const [songName, setSongName] = useState("");
  const [artist, setArtist] = useState("");
  const [image, setImage] = useState(null);
  const [songFile, setSongFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const navigate = useNavigate();

  const handleImageChange = (e) => setImage(e.target.files[0]);
  const handleSongChange = (e) => setSongFile(e.target.files[0]);

  const handleUpload = async () => {
    if (!songName || !artist || !songFile) {
      setError("Please provide song name, artist, and audio file");
      return;
    }

    setIsUploading(true);
    setError("");
    setSuccess("");

    try {
      const audioFormData = new FormData();
      audioFormData.append("file", songFile);
      audioFormData.append("title", songName);
      audioFormData.append("artist", artist);

      const response = await songsAPI.uploadSong(audioFormData);

      if (image && response.data.song?.id) {
        const imageFormData = new FormData();
        imageFormData.append("file", image);
        await songsAPI.uploadPoster(response.data.song.id, imageFormData);
      }

      setSuccess("Song uploaded successfully!");
      setSongName("");
      setArtist("");
      setImage(null);
      setSongFile(null);

      setTimeout(() => navigate("/"), 2000);
    } catch (error) {
      setError(error.response?.data?.message || "Upload failed. Try again.");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="page-bg flex items-center justify-center relative overflow-hidden">

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="
        bg-white/90 dark:bg-gray-800
        backdrop-blur-lg rounded-2xl shadow-2xl
        p-8 w-full max-w-md
        text-gray-800 dark:text-white
        "
      >

        {/* Header */}
        <div className="flex items-center mb-6">
          <button
            className="hover:text-indigo-500 dark:hover:text-indigo-300"
            onClick={() => navigate("/")}
          >
            <FiArrowLeft className="w-6 h-6" />
          </button>

          <h1 className="text-xl flex-1 text-center font-semibold">
            Upload Music
          </h1>
        </div>

        {/* Alerts */}
        {error && (
          <div className="mb-4 p-3 bg-red-500/20 text-red-400 rounded-lg text-sm">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-4 p-3 bg-green-500/20 text-green-400 rounded-lg text-sm">
            {success}
          </div>
        )}

        {/* Inputs */}
        <div className="space-y-4">
          <input
            type="text"
            placeholder="Song Title"
            value={songName}
            onChange={(e) => setSongName(e.target.value)}
            className="
            w-full rounded-xl px-4 py-3 outline-none
            bg-gray-100 dark:bg-gray-700
            text-gray-800 dark:text-white
            focus:ring-2 focus:ring-pink-500
            "
          />

          <input
            type="text"
            placeholder="Artist Name"
            value={artist}
            onChange={(e) => setArtist(e.target.value)}
            className="
            w-full rounded-xl px-4 py-3 outline-none
            bg-gray-100 dark:bg-gray-700
            text-gray-800 dark:text-white
            focus:ring-2 focus:ring-pink-500
            "
          />
        </div>

        {/* File Upload */}
        <div className="flex flex-col gap-4 mt-6">

          <label
            className={`block w-full px-4 py-3 rounded-xl cursor-pointer text-sm font-medium text-center transition ${
              songFile
                ? "bg-green-500/20 border border-green-400 text-green-400"
                : "bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 hover:bg-gray-200 dark:hover:bg-gray-600"
            }`}
          >
            {songFile ? `🎵 ${songFile.name}` : "Upload Audio File (Required)"}

            <input
              type="file"
              accept="audio/*"
              className="hidden"
              onChange={handleSongChange}
            />
          </label>

          <label
            className={`block w-full px-4 py-3 rounded-xl cursor-pointer text-sm font-medium text-center transition ${
              image
                ? "bg-blue-500/20 border border-blue-400 text-blue-400"
                : "bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 hover:bg-gray-200 dark:hover:bg-gray-600"
            }`}
          >
            {image ? `🖼️ ${image.name}` : "Upload Cover Image (Optional)"}

            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleImageChange}
            />
          </label>
        </div>

        {/* Upload Button */}
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={handleUpload}
          disabled={isUploading}
          className={`mt-8 w-full py-3 rounded-xl font-medium text-lg transition ${
            isUploading
              ? "bg-gray-500 cursor-not-allowed"
              : "bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white"
          }`}
        >
          {isUploading ? "Uploading..." : "Upload Song"}
        </motion.button>

      </motion.div>
    </div>
  );
}

export default Upload;