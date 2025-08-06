import { uploadAudio, uploadImage } from "../services/storage.service.js";
import SongModel from "../models/song.model.js";

// 🟢 Upload a new song (audio only)
export const uploadSongController = async (req, res) => {
  try {
    const { title, artist } = req.body;
    const file = req.file;
    
    // Get user ID from authenticated request
    const userId = req.user.id;

    if (!title || !artist || !file) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    // Upload audio buffer to ImageKit
    const result = await uploadAudio(file.buffer);

    const song = new SongModel({
      title,
      artist,
      audio: result.url,
      audioId: result.fileId || result.id,
      userId: userId // Store the user ID with the song
    });

    await song.save();

    return res.status(201).json({
      message: "Song uploaded successfully",
      song: {
        id: song._id,
        title: song.title,
        artist: song.artist,
        audio: song.audio,
        poster: song.poster
      }
    });
  } catch (error) {
    console.error("Upload Error:", error);
    res.status(500).json({ message: "Internal Server Error", error: error.message });
  }
};

// 🟡 Upload a song poster (image)
export const uploadPoster = async (req, res) => {
  try {
    const songId = req.params.id;
    const song = await SongModel.findById(songId);

    if (!song) {
      return res.status(404).json({ message: "Song not found" });
    }

    if (!req.file) {
      return res.status(400).json({ message: "No image file provided" });
    }

    const result = await uploadImage(req.file.buffer);

    song.poster = result.url;
    song.posterId = result.fileId || result.id; // Handle both property names
    await song.save();

    res.status(200).json({
      message: "Poster uploaded successfully",
      song: {
        id: song._id,
        title: song.title,
        artist: song.artist,
        audio: song.audio,
        poster: song.poster
      }
    });
  } catch (error) {
    console.error("Poster upload error:", error);
    res.status(500).json({ message: "Failed to upload poster", error: error.message });
  }
};

// 🔵 Get all songs
export const getAllSongs = async (req, res) => {
  try {
    const songs = await SongModel.find({});
    res.status(200).json({ 
      message: "Songs fetched successfully", 
      songs 
    });
  } catch (error) {
    console.error("Error fetching songs:", error);
    res.status(500).json({ 
      message: "Failed to fetch songs", 
      error: error.message 
    });
  }
};

// 🟠 Get song by ID
export const getSongById = async (req, res) => {
  try {
    const id = req.params.id;
    const song = await SongModel.findById(id);

    if (!song) {
      return res.status(404).json({ message: "Song not found" });
    }

    res.status(200).json({
      message: "Song fetched successfully",
      song: {
        id: song._id,
        title: song.title,
        artist: song.artist,
        audio: song.audio,
        poster: song.poster
      }
    });
  } catch (error) {
    console.error("Error fetching song:", error);
    res.status(500).json({ 
      message: "Failed to fetch song", 
      error: error.message 
    });
  }
};

// 🟣 Search songs
export const searchSongs = async (req, res) => {
  try {
    // Fix: Support both query parameter names
    const query = req.query.keyword || req.query.q || "";
    
    if (query.length < 2) {
      return res.status(400).json({ 
        message: "Search query must be at least 2 characters" 
      });
    }

    const songs = await SongModel.find({
      $or: [
        { title: { $regex: query, $options: "i" } },
        { artist: { $regex: query, $options: "i" } }
      ]
    });

    res.status(200).json({
      message: "Songs fetched successfully",
      songs
    });
  } catch (error) {
    console.error("Search error:", error);
    res.status(500).json({ 
      message: "Failed to search songs", 
      error: error.message 
    });
  }
};

// ✏️ Update a song
export const updateSong = async (req, res) => {
  try {
    const id = req.params.id;
    const { title, artist, genre } = req.body;

    const updatedSong = await SongModel.findByIdAndUpdate(
      id,
      { title, artist, genre },
      { new: true }
    );

    if (!updatedSong) {
      return res.status(404).json({ message: "Song not found" });
    }

    res.status(200).json({
      message: "Song updated successfully",
      song: updatedSong,
    });
  } catch (error) {
    console.error("Update error:", error);
    res.status(500).json({ message: "Failed to update song", error: error.message });
  }
};

// ❌ Delete a song
export const deleteSong = async (req, res) => {
  try {
    const id = req.params.id;
    const song = await SongModel.findById(id);

    if (!song) {
      return res.status(404).json({ message: "Song not found" });
    }

    await SongModel.findByIdAndDelete(id);

    res.status(200).json({ message: "Song deleted successfully" });
  } catch (error) {
    console.error("Delete error:", error);
    res.status(500).json({ message: "Failed to delete song", error: error.message });
  }
};

// Add this new function to get songs by user ID
export const getUserSongs = async (req, res) => {
  try {
    const userId = req.user.id; // Get user ID from authenticated request
    
    const userSongs = await SongModel.find({ userId });
    
    res.status(200).json({
      message: "User songs fetched successfully",
      songs: userSongs
    });
  } catch (error) {
    console.error("Error fetching user songs:", error);
    res.status(500).json({ 
      message: "Failed to fetch user songs", 
      error: error.message 
    });
  }
};
