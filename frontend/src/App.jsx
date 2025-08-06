import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import PropTypes from 'prop-types';
import AudioProvider from './context/AudioProvider';
import { AuthProvider } from './context/AuthProvider';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import Search from './pages/Search';
import Upload from './pages/Upload';
import Login from './pages/Login';
import Register from './pages/Register';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  if (!token) {
    return <Navigate to="/login" />;
  }
  return children;
};

ProtectedRoute.propTypes = {
  children: PropTypes.node.isRequired
};

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AudioProvider>
          <div className="flex flex-col min-h-screen pb-16">
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/" element={
                <ProtectedRoute>
                  <Home />
                </ProtectedRoute>
              } />
              <Route path="/search" element={
                <ProtectedRoute>
                  <Search />
                </ProtectedRoute>
              } />
              <Route path="/upload" element={
                <ProtectedRoute>
                  <Upload />
                </ProtectedRoute>
              } />
            </Routes>
            <Navigation />
          </div>
        </AudioProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;

