import mongoose from "mongoose";

const songSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  artist: {
    type: String,
    required: true
  },
  audio: {
    type: String,
    required: true
  },
  audioId: {
    type: String
  },
  poster: {
    type: String,
    default: "https://discussions.apple.com/content/attachment/592590040"
  },
  posterId: {
    type: String,
    default: null
  },
  // Add userId field to track who uploaded the song
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true
});

const SongModel = mongoose.model('Song', songSchema);
export default SongModel;