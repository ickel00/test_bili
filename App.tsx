import React, { useState, useEffect, useRef } from 'react';
import { Search as SearchIcon, X, Loader2 } from 'lucide-react';
import Sidebar from './components/Sidebar';
import VideoCard from './components/VideoCard';
import VideoPlayer from './components/VideoPlayer';
import { VideoItem, AppView } from './types';
import { searchVideosWithGemini } from './services/geminiService';

// Initial Mock Data to populate the UI before searching
const INITIAL_VIDEOS: VideoItem[] = [
  { id: '1', title: 'Cyberpunk 2077: Phantom Liberty Final Review', cover: 'https://picsum.photos/seed/cyberpunk/600/340', upName: 'GamersNexus', views: '1.2M', duration: '24:10' },
  { id: '2', title: 'Top 10 Anime Openings of Fall 2024', cover: 'https://picsum.photos/seed/anime/600/340', upName: 'Gigguk', views: '850k', duration: '15:42' },
  { id: '3', title: 'How I Built a Bilibili Client in React', cover: 'https://picsum.photos/seed/code/600/340', upName: 'TechWithTim', views: '45k', duration: '10:05' },
  { id: '4', title: 'Delicious Spicy Szechuan Noodles Recipe', cover: 'https://picsum.photos/seed/food/600/340', upName: 'ChefWang', views: '3.4M', duration: '08:30' },
  { id: '5', title: 'Genshin Impact 5.0 Update Teaser', cover: 'https://picsum.photos/seed/genshin/600/340', upName: 'HoYoverse', views: '5.1M', duration: '03:20' },
  { id: '6', title: 'Building a Mechanical Keyboard from Scratch', cover: 'https://picsum.photos/seed/keyboard/600/340', upName: 'TaehaTypes', views: '200k', duration: '45:00' },
  { id: '7', title: 'A Day in the Life of a Software Engineer in Tokyo', cover: 'https://picsum.photos/seed/tokyo/600/340', upName: 'Paolo', views: '89k', duration: '18:15' },
  { id: '8', title: 'Relaxing Lo-Fi Beats for Coding 24/7', cover: 'https://picsum.photos/seed/music/600/340', upName: 'LofiGirl', views: '12k', duration: 'Live' },
];

const App: React.FC = () => {
  const [view, setView] = useState<AppView>(AppView.HOME);
  const [activeCategory, setActiveCategory] = useState('recommend');
  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(false);
  const [videos, setVideos] = useState<VideoItem[]>(INITIAL_VIDEOS);
  
  // Search State
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Handle Category Change
  const handleCategorySelect = (id: string) => {
    setActiveCategory(id);
    if (id === 'recommend') {
        setVideos(INITIAL_VIDEOS); // Reset to default
    } else {
        // Trigger a "Smart Search" based on category name
        handleSearch(id);
    }
  };

  // Handle Search
  const handleSearch = async (query: string) => {
    if (!query.trim()) return;
    
    setIsSearching(true);
    // If it's a category click, don't change view to search necessarily, but update content
    // If it's manual search, stay in view
    
    try {
      const results = await searchVideosWithGemini(query);
      setVideos(results);
    } finally {
      setIsSearching(false);
    }
  };

  const handleManualSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery) handleSearch(searchQuery);
  };

  // Enter Player Mode
  const onVideoClick = (video: VideoItem) => {
    setSelectedVideo(video);
    setView(AppView.PLAYER);
  };

  // Exit Player Mode
  const closePlayer = () => {
    setSelectedVideo(null);
    setView(AppView.HOME);
  };

  // Global Keyboard Shortcuts (Simple Version)
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
        // Press 'S' to focus search
        if (e.key.toLowerCase() === 's' && view === AppView.HOME && document.activeElement !== searchInputRef.current) {
            e.preventDefault();
            searchInputRef.current?.focus();
        }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [view]);

  return (
    <div className="flex h-screen bg-[#0f0f12] text-white overflow-hidden font-sans selection:bg-bilibili-pink selection:text-white">
      
      {/* Navigation Sidebar */}
      {view !== AppView.PLAYER && (
        <Sidebar 
          activeCategory={activeCategory} 
          onSelectCategory={handleCategorySelect}
          isExpanded={isSidebarExpanded}
          setIsExpanded={setIsSidebarExpanded}
        />
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full relative">
        
        {/* Header / Search Bar */}
        {view !== AppView.PLAYER && (
          <header className="h-20 flex items-center justify-between px-8 z-10 sticky top-0 bg-gradient-to-b from-[#0f0f12] to-transparent">
             <div className="flex items-center gap-4 text-2xl font-bold tracking-tight opacity-90">
                {activeCategory === 'recommend' ? 'Recommended' : activeCategory.charAt(0).toUpperCase() + activeCategory.slice(1)}
             </div>

             <div className="flex items-center gap-4">
               <form onSubmit={handleManualSearchSubmit} className="relative group">
                 <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-bilibili-pink transition-colors" size={18} />
                 <input
                    ref={searchInputRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search Bilibili (Press 'S')"
                    className="bg-bilibili-card border border-white/5 rounded-full py-2 pl-10 pr-4 w-64 focus:w-80 focus:border-bilibili-pink focus:outline-none transition-all duration-300 text-sm placeholder-gray-500 shadow-inner"
                 />
               </form>
               
               <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-bilibili-pink to-bilibili-blue p-[2px] cursor-pointer hover:scale-105 transition-transform">
                  <div className="w-full h-full rounded-full bg-gray-800 overflow-hidden">
                     <img src="https://picsum.photos/seed/user/100/100" alt="Avatar" className="w-full h-full object-cover" />
                  </div>
               </div>
             </div>
          </header>
        )}

        {/* Scrollable Grid Area */}
        {view !== AppView.PLAYER && (
            <main className="flex-1 overflow-y-auto px-8 pb-10 custom-scrollbar">
                {isSearching ? (
                    <div className="h-full flex flex-col items-center justify-center text-gray-400 gap-4">
                        <Loader2 className="animate-spin text-bilibili-pink" size={48} />
                        <p>Asking Gemini for recommendations...</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-slide-up">
                        {videos.map((video) => (
                            <VideoCard 
                                key={video.id} 
                                video={video} 
                                onClick={onVideoClick} 
                            />
                        ))}
                    </div>
                )}

                {/* Footer Spacer */}
                <div className="h-20" />
            </main>
        )}

        {/* Video Player Overlay */}
        {view === AppView.PLAYER && selectedVideo && (
            <VideoPlayer 
                video={selectedVideo} 
                onClose={closePlayer} 
            />
        )}
      </div>
    </div>
  );
};

export default App;