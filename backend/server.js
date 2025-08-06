import app from './src/app.js';
import connectDB from './src/db/db.js';
import dotenv from 'dotenv';
import { networkInterfaces } from 'os';

dotenv.config();

// Get local IP address
const getLocalIP = () => {
  const nets = networkInterfaces();
  for (const name of Object.keys(nets)) {
    for (const net of nets[name]) {
      // Skip over non-IPv4 and internal (i.e. 127.0.0.1) addresses
      if (net.family === 'IPv4' && !net.internal) {
        return net.address;
      }
    }
  }
  return '127.0.0.1';
};

const PORT = process.env.PORT || 5000;

// Add error handling for database connection
try {
  await connectDB();
  console.log('Database connected successfully');
} catch (error) {
  console.error('Database connection failed:', error);
  process.exit(1);
}

// Create server with error handling
const server = app.listen(PORT, '0.0.0.0', () => {
  const localIP = getLocalIP();
  console.log(`Server is running on port ${PORT}`);
  console.log(`Access the server from your network at: http://${localIP}:${PORT}`);
  console.log(`Full API URL: http://${localIP}:${PORT}/api`);
});

server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is already in use`);
  } else {
    console.error('Server error:', error);
  }
  process.exit(1);
});

console.log('JWT_SECRET is set:', !!process.env.JWT_SECRET);
