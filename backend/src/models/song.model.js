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
    default: "https://i.pinimg.com/236x/14/7c/61/147c616ae52d90c92facd1e126c1b7c3.jpg"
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