import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";
import { songsAPI } from '../services/api';

function Upload() {
  const [songName, setSongName] = useState("");
  const [artist, setArtist] = useState("");
  const [image, setImage] = useState(null);
  const [songFile, setSongFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSongChange = (e) => {
    setSongFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    // Validation
    if (!songName || !artist || !songFile) {
      setError("Please provide song name, artist, and audio file");
      return;
    }

    setIsUploading(true);
    setError("");
    setSuccess("");

    try {
      // Step 1: Upload the audio file
      const audioFormData = new FormData();
      audioFormData.append("file", songFile);
      audioFormData.append("title", songName);
      audioFormData.append("artist", artist);

      const response = await songsAPI.uploadSong(audioFormData);
      
      console.log("Song upload response:", response.data);

      // Step 2: If image is provided, upload it as poster
      if (image && response.data.song && response.data.song.id) {
        const imageFormData = new FormData();
        imageFormData.append("file", image);

        const imageResponse = await songsAPI.uploadPoster(
          response.data.song.id, 
          imageFormData
        );
        
        console.log("Image upload response:", imageResponse.data);
      }

      // Show success message
      setSuccess("Song uploaded successfully!");
      
      // Reset form fields
      setSongName("");
      setArtist("");
      setImage(null);
      setSongFile(null);
      
      // Navigate to home page after a brief delay
      setTimeout(() => navigate('/'), 2000);
    } catch (error) {
      console.error("Upload error:", error);
      setError(
        error.response?.data?.message || 
        "Upload failed. Please check your connection and try again."
      );
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white p-4">
      {/* Header */}
      <div className="flex items-center mb-6">
        <button 
          className="text-black"
          onClick={() => navigate('/')}
        >
          <FiArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-lg flex-1 text-center font-semibold">Upload Music</h1>
      </div>

      {/* Form */}
      <div className="mt-8">
        {error && (
          <div className="mb-4 p-3 bg-red-50 text-red-700 rounded-md">
            {error}
          </div>
        )}
        
        {success && (
          <div className="mb-4 p-3 bg-green-50 text-green-700 rounded-md">
            {success}
          </div>
        )}

        <div className="space-y-4">
          <input
            type="text"
            placeholder="Song Title"
            value={songName}
            onChange={(e) => setSongName(e.target.value)}
            className="w-full border border-gray-300 rounded-xl px-4 py-3 text-gray-800 outline-none focus:ring-2 focus:ring-black"
          />
          <input
            type="text"
            placeholder="Artist Name"
            value={artist}
            onChange={(e) => setArtist(e.target.value)}
            className="w-full border border-gray-300 rounded-xl px-4 py-3 text-gray-800 outline-none focus:ring-2 focus:ring-black"
          />
        </div>

        {/* Upload Buttons */}
        <div className="flex flex-col gap-4 mt-6">
          <div>
            <label className={`block w-full bg-gray-100 px-4 py-3 rounded-xl cursor-pointer text-sm font-medium hover:bg-gray-200 ${
              songFile ? 'bg-green-50 text-green-700 border border-green-300' : ''
            }`}>
              {songFile ? `Selected: ${songFile.name}` : 'Upload Audio File (Required)'}
              <input
                type="file"
                accept="audio/*"
                className="hidden"
                onChange={handleSongChange}
              />
            </label>
          </div>

          <div>
            <label className={`block w-full bg-gray-100 px-4 py-3 rounded-xl cursor-pointer text-sm font-medium hover:bg-gray-200 ${
              image ? 'bg-green-50 text-green-700 border border-green-300' : ''
            }`}>
              {image ? `Selected: ${image.name}` : 'Upload Cover Image (Optional)'}
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleImageChange}
              />
            </label>
          </div>
        </div>

        {/* Upload Button */}
        <button
          onClick={handleUpload}
          disabled={isUploading}
          className={`mt-8 w-full bg-black text-white py-3 rounded-xl font-medium ${
            isUploading ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-800'
          }`}
        >
          {isUploading ? 'Uploading...' : 'Upload Song'}
        </button>
      </div>
    </div>
  );
}

export default Upload;
