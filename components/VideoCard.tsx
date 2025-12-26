import React from 'react';
import { PlayCircle } from 'lucide-react';
import { VideoItem } from '../types';

interface VideoCardProps {
  video: VideoItem;
  onClick: (video: VideoItem) => void;
  isFocused?: boolean; // For keyboard navigation logic if added later
}

const VideoCard: React.FC<VideoCardProps> = ({ video, onClick, isFocused }) => {
  return (
    <div 
      onClick={() => onClick(video)}
      className={`
        group relative rounded-xl overflow-hidden cursor-pointer bg-bilibili-card
        transition-all duration-300 ease-out
        hover:scale-105 hover:shadow-xl hover:shadow-black/50 hover:z-10
        ${isFocused ? 'ring-4 ring-bilibili-pink scale-105 z-10' : ''}
      `}
    >
      {/* Thumbnail Aspect Ratio 16:9 */}
      <div className="aspect-video relative overflow-hidden">
        <img 
          src={video.cover} 
          alt={video.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        
        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
        
        {/* Duration Badge */}
        <div className="absolute bottom-2 right-2 bg-black/60 backdrop-blur-sm px-1.5 py-0.5 rounded text-xs font-medium text-white">
          {video.duration}
        </div>

        {/* Hover Play Icon */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
           <PlayCircle className="text-white drop-shadow-lg" size={48} fill="rgba(251, 114, 153, 0.9)" />
        </div>
      </div>

      {/* Content Info */}
      <div className="p-3">
        <h3 className="text-white text-sm font-bold line-clamp-2 leading-tight mb-1 group-hover:text-bilibili-pink transition-colors">
          {video.title}
        </h3>
        <div className="flex justify-between items-center text-xs text-gray-400 mt-2">
          <span className="flex items-center gap-1">
             <span className="bg-white/10 px-1 rounded hover:bg-bilibili-pink hover:text-white transition-colors">UP</span>
             {video.upName}
          </span>
          <span>{video.views} plays</span>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;