import React, { createContext, useContext, useState, useRef, useEffect } from 'react';
import { Story } from '../types';

interface AudioContextType {
  currentStory: Story | null;
  isPlaying: boolean;
  progress: number;
  duration: number;
  playStory: (story: Story) => void;
  togglePlay: () => void;
  seek: (time: number) => void;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

export const AudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentStory, setCurrentStory] = useState<Story | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio();
    }

    const audio = audioRef.current;

    const handleTimeUpdate = () => setProgress(audio.currentTime);
    const handleLoadedMetadata = () => setDuration(audio.duration);
    const handleEnded = () => setIsPlaying(false);

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('ended', handleEnded);
    };
  }, []);

  const playStory = (story: Story) => {
    if (!audioRef.current) return;
    
    if (currentStory?.id === story.id) {
      togglePlay();
      return;
    }

    setCurrentStory(story);
    // In a real app, story.audioUrl would be a real URL
    // For demo, we use a placeholder or just simulate
    audioRef.current.src = story.audioUrl || ''; 
    audioRef.current.play().catch(e => console.log('Audio play failed:', e));
    setIsPlaying(true);
  };

  const togglePlay = () => {
    if (!audioRef.current || !currentStory) return;
    
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(e => console.log('Audio play failed:', e));
    }
    setIsPlaying(!isPlaying);
  };

  const seek = (time: number) => {
    if (!audioRef.current) return;
    audioRef.current.currentTime = time;
    setProgress(time);
  };

  return (
    <AudioContext.Provider value={{ currentStory, isPlaying, progress, duration, playStory, togglePlay, seek }}>
      {children}
    </AudioContext.Provider>
  );
};

export const useAudio = () => {
  const context = useContext(AudioContext);
  if (context === undefined) {
    throw new Error('useAudio must be used within an AudioProvider');
  }
  return context;
};
