import React, { useState, useEffect, useCallback } from 'react';
import { ArrowLeft, Play, Pause, Volume2, Maximize, SkipForward, SkipBack } from 'lucide-react';
import { VideoItem } from '../types';

interface VideoPlayerProps {
  video: VideoItem | null;
  onClose: () => void;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ video, onClose }) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [showControls, setShowControls] = useState(true);
  const [volume, setVolume] = useState(80);

  // Auto-hide controls for immersion
  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    const resetTimer = () => {
      setShowControls(true);
      clearTimeout(timeout);
      timeout = setTimeout(() => {
        if (isPlaying) setShowControls(false);
      }, 3000);
    };

    window.addEventListener('mousemove', resetTimer);
    window.addEventListener('keydown', resetTimer);
    resetTimer();

    return () => {
      window.removeEventListener('mousemove', resetTimer);
      window.removeEventListener('keydown', resetTimer);
      clearTimeout(timeout);
    };
  }, [isPlaying]);

  // Simulate video progress
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 0.5));
    }, 1000);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const togglePlay = useCallback(() => setIsPlaying(!isPlaying), [isPlaying]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === ' ' || e.key === 'Enter') togglePlay();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, togglePlay]);

  if (!video) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center animate-fade-in">
      {/* Background/Video Area */}
      <div className="absolute inset-0 bg-gray-900 flex items-center justify-center overflow-hidden">
        {/* Simulated Video Content */}
        <div 
          className="relative w-full h-full"
          style={{
             backgroundImage: `url(${video.cover})`,
             backgroundSize: 'cover',
             backgroundPosition: 'center',
             filter: 'blur(20px) brightness(0.3)'
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-white/20 text-9xl font-bold select-none">VIDEO</span>
        </div>
        
        {/* Simple visualizer to make it feel alive */}
        {isPlaying && (
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-bilibili-pink to-bilibili-blue opacity-50 animate-pulse" />
        )}
      </div>

      {/* Top Bar (Back) */}
      <div className={`absolute top-0 left-0 right-0 p-6 bg-gradient-to-b from-black/80 to-transparent transition-opacity duration-300 ${showControls ? 'opacity-100' : 'opacity-0'}`}>
        <button 
          onClick={onClose}
          className="flex items-center gap-2 text-white/80 hover:text-white hover:bg-white/10 px-4 py-2 rounded-full transition-all"
        >
          <ArrowLeft size={24} />
          <span className="font-medium text-lg">{video.title}</span>
        </button>
      </div>

      {/* Center Play/Pause indicator (briefly shown on toggle) */}
      {!isPlaying && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/20 backdrop-blur-[1px]">
             <Play size={80} className="text-white/80" fill="white" />
          </div>
      )}

      {/* Bottom Controls */}
      <div className={`absolute bottom-0 left-0 right-0 px-8 py-8 bg-gradient-to-t from-black/90 via-black/60 to-transparent transition-opacity duration-300 ${showControls ? 'opacity-100' : 'opacity-0'}`}>
        
        {/* Progress Bar */}
        <div className="group relative w-full h-1.5 bg-white/20 rounded-full cursor-pointer mb-4 hover:h-2.5 transition-all">
          <div 
            className="absolute top-0 left-0 h-full bg-bilibili-pink rounded-full relative"
            style={{ width: `${progress}%` }}
          >
             <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full scale-0 group-hover:scale-100 transition-transform shadow-lg" />
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <button onClick={togglePlay} className="text-white hover:text-bilibili-pink transition-colors">
              {isPlaying ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" />}
            </button>
            <button className="text-white/80 hover:text-white">
                <SkipBack size={24} />
            </button>
             <button className="text-white/80 hover:text-white">
                <SkipForward size={24} />
            </button>
            
            <div className="text-sm font-medium text-white/70 font-mono">
                {Math.floor((progress/100) * 12)}:{(Math.floor((progress/100) * 60) % 60).toString().padStart(2, '0')} / {video.duration}
            </div>
          </div>

          <div className="flex items-center gap-6">
             {/* Quality Tag */}
             <div className="px-2 py-1 rounded bg-bilibili-pink/20 text-bilibili-pink text-xs font-bold border border-bilibili-pink/30">
                4K HDR
             </div>

             <div className="flex items-center gap-2 group">
                <Volume2 size={24} className="text-white/80" />
                <div className="w-20 h-1 bg-white/30 rounded-full overflow-hidden">
                    <div className="h-full bg-white w-[80%]" />
                </div>
             </div>
             
             <button className="text-white/80 hover:text-white">
                <Maximize size={24} />
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;