// components/Playlist.js

const songs = [
  { title: 'Ho Hey', artist: 'The Lumineers', image: 'https://plus.unsplash.com/premium_photo-1750317246680-8e0c19023ec5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxfHx8ZW58MHx8fHx8' },
  { title: 'Fix You', artist: 'Coldplay', image: 'https://images.unsplash.com/photo-1750173360515-05ca2fb9873d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw0MHx8fGVufDB8fHx8fA%3D%3D' },
  { title: 'Shape of You', artist: 'Ed Sheeran', image: 'https://images.unsplash.com/photo-1750566340769-888bc859d981?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw4fHx8ZW58MHx8fHx8' },
  { title: 'Rolling in the Deep', artist: 'Adele', image: 'https://images.unsplash.com/photo-1743763130798-2f8b6b4fa657?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
  { title: 'Believer', artist: 'Imagine Dragons', image: 'https://images.unsplash.com/photo-1751042822183-709049032563?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxOHx8fGVufDB8fHx8fA%3D%3D' },
  { title: 'Sugar', artist: 'Maroon 5', image: 'https://images.unsplash.com/photo-1751042822183-709049032563?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxOHx8fGVufDB8fHx8fA%3D%3D' },
  { title: 'Shake it Off', artist: 'Taylor Swift', image: 'https://images.unsplash.com/photo-1750173360515-05ca2fb9873d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw0MHx8fGVufDB8fHx8fA%3D%3D' },
  { title: 'Sorry', artist: 'Justin Bieber', image: 'https://images.unsplash.com/photo-1743763130798-2f8b6b4fa657?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
];
export default function Playlist() {
  return (
    <div className="flex-1 overflow-y-auto px-4">
      {songs.map((song, index) => (
        <div key={index} className="flex items-center space-x-4 py-3">
          <img src={song.image} alt={song.title} className="w-14 h-14 rounded-md object-cover" />
          <div>
            <h2 className="font-medium">{song.title}</h2>
            <p className="text-gray-500 text-sm">{song.artist}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
