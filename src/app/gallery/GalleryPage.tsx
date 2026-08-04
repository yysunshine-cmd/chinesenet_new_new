import React, { useState, useEffect, useRef } from 'react';
import { 
  Image as ImageIcon, 
  ShieldCheck, 
  Download, 
  Sparkles, 
  ArrowLeft, 
  Calendar, 
  User, 
  Tag, 
  Search, 
  ArrowLeftRight, 
  ChevronLeft, 
  ChevronRight, 
  Maximize2, 
  X, 
  Check, 
  Clock,
  ExternalLink
} from 'lucide-react';
import { getGalleryAlbums, POPULAR_TAGS, SPECIFIC_PERSONS, Album } from './galleryData';

interface GalleryPageProps {
  isCloudflareLoaded: boolean;
}

export default function GalleryPage({ isCloudflareLoaded }: GalleryPageProps) {
  // Database state
  const [allAlbums] = useState<Album[]>(() => getGalleryAlbums());
  
  // Filter & Sort state
  const [selectedCategory, setSelectedCategory] = useState<string>('全部-默认');
  const [selectedPerson, setSelectedPerson] = useState<string>('');
  const [tagInput, setTagInput] = useState<string>('');
  const [appliedTags, setAppliedTags] = useState<string[]>([]);
  const [sortType, setSortType] = useState<'default' | 'time-desc' | 'time-asc'>('default');
  
  // Custom dropdown panels
  const [showPersonDropdown, setShowPersonDropdown] = useState<boolean>(false);
  const [showTagSearch, setShowTagSearch] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Navigation & Detail state
  const [selectedAlbumId, setSelectedAlbumId] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Touch & Mouse Swipe State for Manual Sliding
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const [dragStart, setDragStart] = useState<number | null>(null);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const sliderRef = useRef<HTMLDivElement>(null);

  // Auto-collapse panels on clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setShowPersonDropdown(false);
        setShowTagSearch(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Active Selected Album computed
  const activeAlbum = allAlbums.find(a => a.id === selectedAlbumId);

  // Smart Filtering Logic
  const filteredAlbums = allAlbums.filter(album => {
    // 1. Category filter
    if (selectedCategory !== '全部-默认' && album.category !== selectedCategory) {
      return false;
    }
    // 2. Person filter
    if (selectedPerson && album.person !== selectedPerson) {
      return false;
    }
    // 3. Tags filter (match all queried tags)
    if (appliedTags.length > 0) {
      const matchAll = appliedTags.every(qTag => 
        album.tags.some(aTag => aTag.toLowerCase().includes(qTag.toLowerCase()))
      );
      if (!matchAll) return false;
    }
    return true;
  });

  // Sorting Logic
  const sortedAlbums = [...filteredAlbums].sort((a, b) => {
    if (sortType === 'time-desc') {
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    } else if (sortType === 'time-asc') {
      return new Date(a.date).getTime() - new Date(b.date).getTime();
    }
    // Default: Admin configured sorting weight
    return b.adminOrder - a.adminOrder;
  });

  // Pagination bounds calculation (50 albums per page)
  const itemsPerPage = 50;
  const totalPages = Math.max(1, Math.ceil(sortedAlbums.length / itemsPerPage));

  const safePage = Math.min(currentPage, totalPages);

  // Reset page safely if filter changes
  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [sortedAlbums.length, totalPages, currentPage]);

  // Handle Preset Tag Insertion
  const handleTagClick = (tag: string) => {
    const currentTags = tagInput.trim().split(/\s+/).filter(Boolean);
    if (!currentTags.includes(tag)) {
      setTagInput(prev => (prev.trim() ? `${prev.trim()} ${tag}` : tag) + ' ');
    }
  };

  // Submit Tag Search
  const handleApplyTags = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const tags = tagInput.trim().split(/\s+/).filter(Boolean);
    setAppliedTags(tags);
    setCurrentPage(1);
  };

  // Reset all tags
  const handleClearTags = () => {
    setTagInput('');
    setAppliedTags([]);
    setCurrentPage(1);
  };

  // Switch Sort Type helper
  const handleToggleSort = () => {
    if (sortType === 'default') {
      setSortType('time-desc');
    } else if (sortType === 'time-desc') {
      setSortType('time-asc');
    } else {
      setSortType('default');
    }
  };

  // Touch handlers for manual slide gestures
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const swipeThreshold = 50; // min distance in px to register a swipe

    if (distance > swipeThreshold && currentPage < totalPages) {
      // Swiped left -> Go to next page
      setCurrentPage(prev => prev + 1);
    } else if (distance < -swipeThreshold && currentPage > 1) {
      // Swiped right -> Go to previous page
      setCurrentPage(prev => prev - 1);
    }

    setTouchStart(null);
    setTouchEnd(null);
  };

  // Mouse Drag handlers for desktop manual sliding
  const handleMouseDown = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    if (target.closest('button') || target.closest('select') || target.closest('input') || target.closest('a')) {
      return;
    }
    setIsDragging(true);
    setDragStart(e.clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || dragStart === null) return;
  };

  const handleMouseUp = (e: React.MouseEvent) => {
    if (!isDragging || dragStart === null) return;
    const distance = dragStart - e.clientX;
    const swipeThreshold = 55; // min distance in px to register a drag swipe

    if (distance > swipeThreshold && currentPage < totalPages) {
      setCurrentPage(prev => prev + 1);
    } else if (distance < -swipeThreshold && currentPage > 1) {
      setCurrentPage(prev => prev - 1);
    }

    setIsDragging(false);
    setDragStart(null);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
    setDragStart(null);
  };

  // Change page without scroll
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  return (
    <div className="space-y-8 pb-16 animate-fade-in text-gray-850 dark:text-zinc-200" id="gallery-page">
      
      {/* Conditionally Render Album Detail View OR Album List Grid */}
      {selectedAlbumId && activeAlbum ? (
        /* ==================== ALBUM DETAIL VIEW ==================== */
        <div className="max-w-[1650px] mx-auto px-3 sm:px-4 md:px-6 space-y-6">
          {/* Back Nav Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-100 dark:border-zinc-850 pb-4">
            <button
              onClick={() => {
                setSelectedAlbumId(null);
                setLightboxIndex(null);
              }}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-100 dark:bg-zinc-900 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 text-gray-700 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all font-bold text-xs cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>返回相册画廊</span>
            </button>

            <div className="flex items-center gap-3 text-xs text-gray-500 dark:text-gray-400 font-mono">
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {activeAlbum.date}
              </span>
              <span className="px-2 py-0.5 rounded bg-indigo-50 dark:bg-zinc-800 text-indigo-600 dark:text-indigo-400 font-semibold font-sans">
                {activeAlbum.category}
              </span>
            </div>
          </div>

          {/* Album Cover & Metadata Block */}
          <div className="bg-gray-50 dark:bg-zinc-900/40 rounded-2xl p-6 sm:p-8 border border-gray-100 dark:border-zinc-850 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-4 aspect-square rounded-xl overflow-hidden shadow-md">
              <img 
                src={activeAlbum.coverUrl} 
                alt={activeAlbum.title} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="md:col-span-8 space-y-4">
              <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 tracking-wider uppercase font-mono">
                ACTIVE DIGITAL ALBUM COLLECTION
              </span>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-gray-900 dark:text-white leading-tight">
                {activeAlbum.title}
              </h2>
              
              {activeAlbum.person && (
                <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-700 dark:text-zinc-300">
                  <span className="font-bold text-gray-500 dark:text-zinc-400">特定人物：</span>
                  <span className="px-2.5 py-1 rounded-lg bg-amber-50 dark:bg-amber-950/20 text-amber-700 dark:text-amber-400 border border-amber-100/50 dark:border-amber-950/50 font-medium">
                    {activeAlbum.person}
                  </span>
                </div>
              )}

              <div className="space-y-1">
                <span className="text-xs font-semibold text-gray-400 dark:text-zinc-500 font-mono block">TAG MATCHES:</span>
                <div className="flex flex-wrap gap-2">
                  {activeAlbum.tags.map((tag, i) => (
                    <span 
                      key={i} 
                      className="px-2 py-1 bg-white dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-lg text-xs text-gray-600 dark:text-zinc-300 font-medium"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 leading-relaxed font-sans">
                本相册内含多张 8K 超高清全景摄影原片。采用分片流式加载，点击任意图片可调用多维微距灯箱以全宽大屏逐帧鉴赏与色谱分析。
              </p>
            </div>
          </div>

          {/* Album Photos Masonry-style Grid */}
          <div className="space-y-4">
            <h3 className="text-lg font-black text-gray-950 dark:text-white flex items-center gap-2">
              <ImageIcon className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              <span>相册精选图片 ({activeAlbum.images.length} 张)</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {activeAlbum.images.map((imgUrl, index) => (
                <div 
                  key={index}
                  onClick={() => setLightboxIndex(index)}
                  className="group relative aspect-video sm:aspect-square md:aspect-video rounded-xl overflow-hidden bg-zinc-950 border border-gray-100 dark:border-zinc-800 shadow-sm cursor-pointer hover:shadow-md transition-all duration-300"
                >
                  <img 
                    src={imgUrl} 
                    alt={`Photo ${index + 1}`} 
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Hover visual details */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="p-3 bg-white/10 backdrop-blur-md rounded-full text-white">
                      <Maximize2 className="w-5 h-5" />
                    </div>
                  </div>

                  <span className="absolute bottom-3 right-3 px-2 py-0.5 rounded bg-black/60 text-white text-[10px] font-mono font-semibold">
                    IMG_{String(index + 1).padStart(2, '0')}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Immersive Lightbox Modal */}
          {lightboxIndex !== null && (
            <div className="fixed inset-0 z-50 bg-black/95 flex flex-col justify-between p-4 md:p-8 animate-fade-in select-none">
              
              {/* Lightbox Top Header bar */}
              <div className="flex items-center justify-between text-white border-b border-zinc-800/60 pb-3">
                <div className="space-y-0.5">
                  <h4 className="text-xs sm:text-sm font-bold text-gray-200">
                    {activeAlbum.title}
                  </h4>
                  <p className="text-[10px] text-zinc-500 font-mono">
                    帧序号: {lightboxIndex + 1} / {activeAlbum.images.length}
                  </p>
                </div>
                
                <button
                  onClick={() => setLightboxIndex(null)}
                  className="p-2 rounded-full bg-zinc-900 text-gray-300 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Lightbox Center Image Stage */}
              <div className="flex-1 flex items-center justify-between relative max-w-6xl mx-auto w-full my-4">
                
                {/* Left arrow */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex(prev => prev !== null ? (prev === 0 ? activeAlbum.images.length - 1 : prev - 1) : null);
                  }}
                  className="absolute left-2 md:left-4 z-10 p-3 rounded-full bg-black/50 hover:bg-zinc-900 border border-zinc-800 text-white hover:scale-105 transition-all cursor-pointer"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>

                {/* Central High-Res Render */}
                <div className="w-full h-full flex items-center justify-center p-2">
                  <img
                    src={activeAlbum.images[lightboxIndex]}
                    alt="Lightbox High Definition"
                    className="max-h-[70vh] md:max-h-[75vh] max-w-full object-contain rounded shadow-2xl transition-all duration-300"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Right arrow */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex(prev => prev !== null ? (prev === activeAlbum.images.length - 1 ? 0 : prev + 1) : null);
                  }}
                  className="absolute right-2 md:right-4 z-10 p-3 rounded-full bg-black/50 hover:bg-zinc-900 border border-zinc-800 text-white hover:scale-105 transition-all cursor-pointer"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>

              </div>

              {/* Lightbox Bottom Info HUD */}
              <div className="text-center text-zinc-400 text-xs py-2 border-t border-zinc-800/60 max-w-xl mx-auto w-full">
                <p className="font-mono">8K UHD RESOLVED • DISTRIBUTION VIA EDGE CDN • CC BY-NC 4.0 LICENSE</p>
                <div className="flex justify-center gap-4 mt-2">
                  <button 
                    onClick={() => alert('原片画质包正在通过边缘流式导出，请稍后...')}
                    className="text-indigo-400 hover:text-indigo-300 font-bold flex items-center gap-1 text-[11px] cursor-pointer"
                  >
                    <Download className="w-3 h-3" />
                    下载单张大图
                  </button>
                  <span className="text-zinc-700">|</span>
                  <span className="text-zinc-500 font-sans">拍摄时间: {activeAlbum.date}</span>
                </div>
              </div>

            </div>
          )}

        </div>
      ) : (
            /* ==================== ALBUMS LIST GRID WITH CONTROLS & PAGINATION ==================== */
            <div className="max-w-[1650px] mx-auto px-3 sm:px-4 md:px-6 space-y-6" id="albums-display-region">

              {/* Single line filter bar and popover panels */}
              <div ref={containerRef} className="relative z-20 space-y-3">
            <div className="bg-white dark:bg-zinc-900 rounded-2xl p-3 shadow-xs flex flex-row items-center justify-between gap-4 overflow-x-auto scrollbar-none">
              <div className="flex flex-row items-center gap-2 sm:gap-3 text-sm md:text-base font-extrabold flex-nowrap shrink-0">
                <span className="text-gray-400 dark:text-zinc-500 font-bold shrink-0">分类|排序：</span>
                
                {/* 1. 全部-默认 */}
                <button
                  onClick={() => {
                    setSelectedCategory('全部-默认');
                    setSortType('default');
                    setSelectedPerson('');
                    setTagInput('');
                    setAppliedTags([]);
                    setCurrentPage(1);
                    setShowPersonDropdown(false);
                    setShowTagSearch(false);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-sm md:text-base font-extrabold transition-all cursor-pointer shrink-0 ${
                    selectedCategory === '全部-默认' && sortType === 'default' && !selectedPerson && appliedTags.length === 0
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'bg-gray-50 dark:bg-zinc-800 text-gray-600 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-700'
                  }`}
                >
                  全部-默认
                </button>

                {/* 2. 按时间(新到旧/旧到新) */}
                <button
                  onClick={() => {
                    setSortType(prev => prev === 'time-desc' ? 'time-asc' : 'time-desc');
                    setCurrentPage(1);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-sm md:text-base font-extrabold transition-all cursor-pointer shrink-0 ${
                    sortType === 'time-desc' || sortType === 'time-asc'
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'bg-gray-50 dark:bg-zinc-800 text-gray-600 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-700'
                  }`}
                >
                  按时间({sortType === 'time-asc' ? '旧到新' : '新到旧'})
                </button>

                {/* Categories */}
                {['政商名人', '艺术演出', '文化交流', '社会活动', '生活游历'].map((category) => {
                  const isActive = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      onClick={() => {
                        setSelectedCategory(category);
                        setCurrentPage(1);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-sm md:text-base font-extrabold transition-all cursor-pointer shrink-0 ${
                        isActive 
                          ? 'bg-indigo-600 text-white shadow-xs' 
                          : 'bg-gray-50 dark:bg-zinc-800 text-gray-600 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-700'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}

                {/* 特定人物[] */}
                <button
                  onClick={() => {
                    setShowPersonDropdown(!showPersonDropdown);
                    setShowTagSearch(false);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-sm md:text-base font-extrabold transition-all flex items-center gap-1 cursor-pointer shrink-0 ${
                    selectedPerson || showPersonDropdown
                      ? 'bg-amber-600 text-white shadow-xs'
                      : 'bg-gray-50 dark:bg-zinc-800 text-gray-600 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-700'
                  }`}
                >
                  <span>特定人物[{selectedPerson || '全部'}]</span>
                  <span className="text-[10px] opacity-80">{showPersonDropdown ? '▲' : '▼'}</span>
                </button>

                {/* 标签检索[][] with confirm button inside or clicking it opens/closes */}
                <button
                  onClick={() => {
                    setShowTagSearch(!showTagSearch);
                    setShowPersonDropdown(false);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-sm md:text-base font-extrabold transition-all flex items-center gap-1 cursor-pointer shrink-0 ${
                    appliedTags.length > 0 || showTagSearch
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'bg-gray-50 dark:bg-zinc-800 text-gray-600 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-700'
                  }`}
                >
                  <span>标签检索[{appliedTags.length > 0 ? `${appliedTags.length}个` : '不限'}][确认]</span>
                  <span className="text-[10px] opacity-80">{showTagSearch ? '▲' : '▼'}</span>
                </button>

              </div>

              {/* Matching results stats on the right of classification bar */}
              <div className="text-sm md:text-base font-extrabold text-gray-800 dark:text-zinc-200 flex flex-row items-center gap-2 shrink-0 border-l border-gray-150 dark:border-zinc-850 pl-4 ml-auto whitespace-nowrap">
                <span className="text-gray-400 dark:text-zinc-500 font-black shrink-0">匹配结果：</span>
                <span className="text-indigo-600 dark:text-indigo-400">{sortedAlbums.length}个</span>
                {sortedAlbums.length > 0 && (
                  <span className="text-[11px] bg-indigo-50 dark:bg-zinc-800 text-indigo-600 dark:text-indigo-400 px-1.5 py-0.5 rounded font-mono font-bold shrink-0">
                    页码: {currentPage}/{totalPages}
                  </span>
                )}
              </div>
            </div>

            {/* Sub dropdown list for Person filtering */}
            {showPersonDropdown && (
              <div className="bg-white dark:bg-zinc-900 border border-gray-150 dark:border-zinc-850 rounded-2xl p-4 shadow-md space-y-2">
                <div className="text-[11px] font-bold text-gray-400 dark:text-zinc-500 uppercase font-mono">
                  选择特定代表人物：
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => {
                      setSelectedPerson('');
                      setCurrentPage(1);
                      setShowPersonDropdown(false);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                      !selectedPerson
                        ? 'bg-amber-500 text-white'
                        : 'bg-gray-50 dark:bg-zinc-850 text-gray-600 dark:text-zinc-350 hover:bg-gray-100'
                    }`}
                  >
                    不限
                  </button>
                  {SPECIFIC_PERSONS.map((person) => {
                    const isActive = selectedPerson === person;
                    return (
                      <button
                        key={person}
                        onClick={() => {
                          setSelectedPerson(person);
                          setCurrentPage(1);
                          setShowPersonDropdown(false);
                        }}
                        className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                          isActive
                            ? 'bg-amber-500 text-white'
                            : 'bg-gray-50 dark:bg-zinc-850 text-gray-600 dark:text-zinc-350 hover:bg-gray-100'
                        }`}
                      >
                        {person}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Smart Tags Search Box & Preset List panel */}
            {showTagSearch && (
              <div className="bg-white dark:bg-zinc-900 border border-gray-150 dark:border-zinc-850 rounded-2xl p-4 shadow-md space-y-4">
                <form onSubmit={(e) => { e.preventDefault(); handleApplyTags(); setShowTagSearch(false); }} className="flex gap-2">
                  <div className="relative flex-1">
                    <input
                      type="text"
                      value={tagInput}
                      onChange={(e) => setTagInput(e.target.value)}
                      placeholder="输入标签(空格分隔多个)..."
                      className="w-full px-4 py-2 rounded-xl bg-gray-50 dark:bg-zinc-800 border border-gray-150 dark:border-zinc-750 text-xs font-bold text-gray-700 dark:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 placeholder:text-gray-400"
                      autoFocus
                    />
                    <Tag className="absolute right-3 top-2.5 w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                  </div>

                  <button
                    type="submit"
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl text-xs transition-all flex items-center gap-1 cursor-pointer shadow-sm shrink-0"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>确认</span>
                  </button>

                  {(tagInput || appliedTags.length > 0) && (
                    <button
                      type="button"
                      onClick={() => {
                        handleClearTags();
                        setShowTagSearch(false);
                      }}
                      className="px-3 py-2 bg-gray-100 dark:bg-zinc-800 hover:bg-gray-200 dark:hover:bg-zinc-750 text-gray-500 dark:text-zinc-300 font-bold rounded-xl text-xs transition-all cursor-pointer"
                    >
                      清空
                    </button>
                  )}
                </form>

                {/* Preset interactive list */}
                <div className="space-y-1.5">
                  <span className="text-[10px] font-semibold text-gray-400 dark:text-zinc-500 font-mono">
                    推荐热门标签 (点击可直接追加)：
                  </span>
                  <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto p-1.5 bg-gray-50/50 dark:bg-zinc-950/20 rounded-xl border border-gray-100/50 dark:border-zinc-850/50 scrollbar-thin">
                    {POPULAR_TAGS.map((tag) => {
                      const isTagInQuery = tagInput.includes(tag);
                      return (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => handleTagClick(tag)}
                          className={`px-2 py-0.5 rounded text-[10px] font-semibold transition-all cursor-pointer ${
                            isTagInQuery 
                              ? 'bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-900/40' 
                              : 'bg-white dark:bg-zinc-800 text-gray-500 dark:text-zinc-400 hover:bg-gray-100 border border-gray-150 dark:border-zinc-700'
                          }`}
                        >
                          +{tag}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* Active filtering feedback indicator */}
            {(selectedCategory !== '全部-默认' || selectedPerson || appliedTags.length > 0) && (
              <div className="p-2.5 rounded-xl bg-indigo-50/40 dark:bg-indigo-950/10 border border-indigo-100/20 dark:border-indigo-950/20 flex flex-wrap gap-2 items-center text-xs text-indigo-700 dark:text-indigo-400 font-bold">
                <span>当前过滤条件：</span>
                {selectedCategory !== '全部-默认' && (
                  <span className="px-2 py-0.5 rounded bg-white dark:bg-zinc-900 shadow-xs">
                    分类: {selectedCategory}
                  </span>
                )}
                {selectedPerson && (
                  <span className="px-2 py-0.5 rounded bg-white dark:bg-zinc-900 shadow-xs">
                    人物: {selectedPerson}
                  </span>
                )}
                {appliedTags.map((tag, i) => (
                  <span key={i} className="px-2 py-0.5 rounded bg-white dark:bg-zinc-900 shadow-xs">
                    #{tag}
                  </span>
                ))}
                <button
                  onClick={() => {
                    setSelectedCategory('全部-默认');
                    setSortType('default');
                    setSelectedPerson('');
                    setTagInput('');
                    setAppliedTags([]);
                    setCurrentPage(1);
                  }}
                  className="ml-auto underline hover:text-indigo-500 text-[10px] font-mono font-black"
                >
                  [重置所有过滤]
                </button>
              </div>
            )}
          </div>



          {/* ALBUM SLIDER WINDOW CONTAINER */}
          {sortedAlbums.length === 0 ? (
            <div className="bg-gray-50 dark:bg-zinc-900/30 rounded-3xl p-16 text-center border border-dashed border-gray-200 dark:border-zinc-800 space-y-4">
              <div className="w-12 h-12 bg-gray-100 dark:bg-zinc-800 rounded-full flex items-center justify-center mx-auto text-gray-400">
                <Search className="w-6 h-6" />
              </div>
              <p className="text-sm text-gray-500 dark:text-zinc-400 font-medium">
                没有找到匹配任何检索条件的画廊相册。
              </p>
              <button
                onClick={() => {
                  setSelectedCategory('全部-默认');
                  setSelectedPerson('');
                  setTagInput('');
                  setAppliedTags([]);
                  setCurrentPage(1);
                }}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl transition-all cursor-pointer"
              >
                清除所有过滤重试
              </button>
            </div>
          ) : (
            <div 
              className={`relative overflow-hidden w-full group rounded-3xl select-none ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseLeave}
              onDragStart={(e) => e.preventDefault()}
              ref={sliderRef}
            >
              {/* Slider Track Wrapper with smooth translation transform */}
              <div 
                className="flex transition-transform duration-500 ease-out"
                style={{ 
                  transform: `translateX(-${(safePage - 1) * 100}%)`,
                  width: `${totalPages * 100}%`
                }}
              >
                {/* Divide albums into totalPages layout blocks */}
                {Array.from({ length: totalPages }).map((_, pIdx) => {
                  const startIdx = pIdx * itemsPerPage;
                  const pageAlbums = sortedAlbums.slice(startIdx, startIdx + itemsPerPage);

                  return (
                    <div 
                      key={pIdx} 
                      className="w-full px-1 flex-shrink-0"
                      style={{ width: `${100 / totalPages}%` }}
                    >
                      {/* Album Grid Row structure: 5 items per row with 300px covers, shrinks if small */}
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 justify-center gap-3 md:gap-4">
                        {pageAlbums.map((album) => (
                          <div
                            key={album.id}
                            onClick={() => setSelectedAlbumId(album.id)}
                            className="bg-white dark:bg-zinc-900 rounded-xl border border-gray-150 dark:border-zinc-850 overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 group cursor-pointer flex flex-col w-full aspect-square max-w-[300px] h-auto mx-auto"
                          >
                            {/* Square aspect ratio Cover Image container */}
                            <div className="relative w-full h-full overflow-hidden bg-zinc-950">
                              <img
                                src={album.coverUrl}
                                alt={album.title}
                                className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-700 ease-out"
                                referrerPolicy="no-referrer"
                              />
                              
                              {/* Dark overlay backing gradient */}
                              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent opacity-90" />

                              {/* Corner dynamic category tag */}
                              <span className="absolute top-2 left-2 px-1.5 py-0.5 rounded bg-black/60 backdrop-blur-xs text-white text-[9px] font-bold font-mono tracking-wider">
                                {album.category}
                              </span>

                              {/* Album cover title details overlaid cleanly at the bottom */}
                              <div className="absolute bottom-2.5 left-2.5 right-2.5 text-white space-y-1">
                                <h4 className="text-[11px] sm:text-xs font-bold font-sans tracking-tight leading-tight text-white line-clamp-2">
                                  {album.title}
                                </h4>
                                
                                <div className="flex items-center justify-between text-[9px] text-gray-300 font-mono pt-0.5 border-t border-white/10">
                                  <span>{album.date}</span>
                                  {album.person ? (
                                    <span className="text-amber-400 font-sans font-semibold">
                                      {album.person}
                                    </span>
                                  ) : (
                                    <span className="text-indigo-400 font-sans">精品库</span>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Slider Left/Right Hover Navigation buttons for Desktop UI */}
              {totalPages > 1 && (
                <>
                  <button
                    onClick={() => currentPage > 1 && handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className={`absolute left-3 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-white/90 dark:bg-zinc-900/90 border border-gray-150 dark:border-zinc-800 text-gray-700 dark:text-zinc-200 shadow-md transition-all hover:scale-105 opacity-0 group-hover:opacity-100 disabled:opacity-0 cursor-pointer`}
                    title="上一页"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => currentPage < totalPages && handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className={`absolute right-3 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-white/90 dark:bg-zinc-900/90 border border-gray-150 dark:border-zinc-800 text-gray-700 dark:text-zinc-200 shadow-md transition-all hover:scale-105 opacity-0 group-hover:opacity-100 disabled:opacity-0 cursor-pointer`}
                    title="下一页"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}

            </div>
          )}

          {/* PAGINATION BAR ROW: 首页、上一页、1、2、……、下一页、尾页 */}
          {sortedAlbums.length > 0 && (
            <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 pt-6 border-t border-gray-100 dark:border-zinc-900 text-xs sm:text-sm font-sans">
              
              {/* First Page Button */}
              <button
                onClick={() => handlePageChange(1)}
                disabled={currentPage === 1}
                className="px-3 py-1.5 rounded-xl bg-white dark:bg-zinc-900 hover:bg-gray-50 dark:hover:bg-zinc-800 text-gray-600 dark:text-zinc-300 border border-gray-100 dark:border-zinc-800 disabled:opacity-40 disabled:hover:bg-white dark:disabled:hover:bg-zinc-900 cursor-pointer font-semibold transition-all"
              >
                首页
              </button>

              {/* Prev Page Button */}
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="px-3 py-1.5 rounded-xl bg-white dark:bg-zinc-900 hover:bg-gray-50 dark:hover:bg-zinc-800 text-gray-600 dark:text-zinc-300 border border-gray-100 dark:border-zinc-800 disabled:opacity-40 disabled:hover:bg-white dark:disabled:hover:bg-zinc-900 cursor-pointer font-semibold transition-all"
              >
                上一页
              </button>

              {/* Numbered Page Buttons with elegant smart truncating */}
              {Array.from({ length: totalPages }).map((_, idx) => {
                const pageNum = idx + 1;
                // Show if pageNum is within 2 of current page, or first/last
                const isNear = Math.abs(pageNum - currentPage) <= 2;
                const isEdge = pageNum === 1 || pageNum === totalPages;
                
                if (!isNear && !isEdge) {
                  // Print ellipsis once on each side of selection
                  if (pageNum === 2 && currentPage > 4) {
                    return <span key={pageNum} className="px-1.5 text-gray-400 font-mono">...</span>;
                  }
                  if (pageNum === totalPages - 1 && currentPage < totalPages - 3) {
                    return <span key={pageNum} className="px-1.5 text-gray-400 font-mono">...</span>;
                  }
                  return null;
                }

                const isSelected = currentPage === pageNum;

                return (
                  <button
                    key={pageNum}
                    onClick={() => handlePageChange(pageNum)}
                    className={`w-9 h-9 rounded-xl font-bold transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-200 dark:shadow-none'
                        : 'bg-white dark:bg-zinc-900 hover:bg-gray-50 dark:hover:bg-zinc-800 text-gray-700 dark:text-zinc-300 border border-gray-100 dark:border-zinc-800'
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}

              {/* Next Page Button */}
              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="px-3 py-1.5 rounded-xl bg-white dark:bg-zinc-900 hover:bg-gray-50 dark:hover:bg-zinc-800 text-gray-600 dark:text-zinc-300 border border-gray-100 dark:border-zinc-800 disabled:opacity-40 disabled:hover:bg-white dark:disabled:hover:bg-zinc-900 cursor-pointer font-semibold transition-all"
              >
                下一页
              </button>

              {/* Last Page Button */}
              <button
                onClick={() => handlePageChange(totalPages)}
                disabled={currentPage === totalPages}
                className="px-3 py-1.5 rounded-xl bg-white dark:bg-zinc-900 hover:bg-gray-50 dark:hover:bg-zinc-800 text-gray-600 dark:text-zinc-300 border border-gray-100 dark:border-zinc-800 disabled:opacity-40 disabled:hover:bg-white dark:disabled:hover:bg-zinc-900 cursor-pointer font-semibold transition-all"
              >
                尾页
              </button>

            </div>
          )}

        </div>
      )}


    </div>
  );
}
