import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar, BottomNav } from './components/Navigation';
import { GlobalAudioPlayer } from './components/GlobalAudioPlayer';
import { AudioProvider } from './context/AudioContext';
import Home from './pages/Home';
import Library from './pages/Library';
import StoryDetail from './pages/StoryDetail';
import Collections from './pages/Collections';
import About from './pages/About';
import Profile from './pages/Profile';

function App() {
  return (
    <AudioProvider>
      <Router>
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/library" element={<Library />} />
              <Route path="/collections" element={<Collections />} />
              <Route path="/about" element={<About />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/story/:id" element={<StoryDetail />} />
              {/* Fallback for other routes */}
              <Route path="*" element={<Home />} />
            </Routes>
          </main>
          <BottomNav />
          <GlobalAudioPlayer />
        </div>
      </Router>
    </AudioProvider>
  );
}

export default App;
