import React, { useState, useRef, useEffect } from 'react';
import { 
  Video, Play, Pause, Eye, Share2, Heart, Film, ArrowLeft, 
  MessageSquare, Flame, Sparkles, Volume2, VolumeX, Maximize2, 
  ChevronRight, Calendar, Star, Award, Compass, Search, Clock, Check
} from 'lucide-react';

interface CustomVideoItem {
  id: string;
  title: string;
  category: 'global-show' | 'premium-movie' | 'past-featured';
  categoryLabel: string;
  imageUrl: string;
  videoUrl: string;
  duration: string;
  status: string;
  viewers: string;
  desc: string;
  publishDate: string;
  rating: number;
  creator: string;
  tags: string[];
}

const RICH_VIDEOS: CustomVideoItem[] = [
  {
    id: 'v1',
    title: '维也纳皇家交响乐团 2026 新年音乐会特辑',
    category: 'global-show',
    categoryLabel: '全球演出',
    imageUrl: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?q=80&w=600&auto=format&fit=crop',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-orchestra-conductor-performing-with-musicians-40502-large.mp4',
    duration: '05:42',
    status: '4K 极清',
    viewers: '48.2万次播放',
    desc: '由世界著名指挥家领衔，在金色大厅为您奉上《蓝色多瑙河》与《拉德茨基进行曲》等传世名作，感受古典乐的巅峰魅力与现场宏大原音。',
    publishDate: '2026-01-01',
    rating: 4.9,
    creator: '维也纳皇家交响乐团',
    tags: ['交响乐', '现场原声', '新年特辑']
  },
  {
    id: 'v2',
    title: '伦敦西区经典音乐剧：《歌剧魅影》2026 现场超清录像',
    category: 'global-show',
    categoryLabel: '全球演出',
    imageUrl: 'https://images.unsplash.com/photo-1503095391758-11200cf53674?q=80&w=600&auto=format&fit=crop',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-curtain-opening-on-a-stage-with-red-lights-40090-large.mp4',
    duration: '12:15',
    status: '蓝光 1080P',
    viewers: '35.4万次播放',
    desc: '不朽的旋律，震撼的舞台视觉，完美重现巴黎歌剧院地下的神秘传奇，高音震撼人心，声光电效果精妙绝伦。',
    publishDate: '2026-03-12',
    rating: 4.8,
    creator: '伦敦西区剧院联盟',
    tags: ['音乐剧', '舞台艺术', '歌剧']
  },
  {
    id: 'v3',
    title: '全球夏日摇滚嘉年华：东京巨蛋巡演震撼现场',
    category: 'global-show',
    categoryLabel: '全球演出',
    imageUrl: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=600&auto=format&fit=crop',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-audience-raising-hands-at-a-music-concert-34063-large.mp4',
    duration: '08:30',
    status: '现场 60FPS',
    viewers: '52.9万次播放',
    desc: '汇聚数十支国际顶尖摇滚乐队，十万名观众欢呼呐喊。全方位机位带您直击吉他狂飙与万人大合唱的激情瞬间。',
    publishDate: '2026-06-25',
    rating: 4.7,
    creator: 'SUMMER SONIC JAPAN',
    tags: ['摇滚', '狂欢夜', '户外现场']
  },
  {
    id: 'v4',
    title: '科幻巨作《星际穿越2：深空启示录》概念宣发预告',
    category: 'premium-movie',
    categoryLabel: '优秀影视',
    imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=600&auto=format&fit=crop',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
    duration: '02:45',
    status: 'HDR 原片',
    viewers: '125.6万次播放',
    desc: '探索人类文明在遥远河外星系的全新篇章。震撼的超大黑洞吸积盘视觉，以及多维空间的绝美展现，科幻电影美学巅峰。',
    publishDate: '2026-07-01',
    rating: 4.9,
    creator: 'Warner Bros. Pictures',
    tags: ['科幻', '大制作', '黑洞探索']
  },
  {
    id: 'v5',
    title: '年度温情自然记录片：《地球微光》第一季终章（高清）',
    category: 'premium-movie',
    categoryLabel: '优秀影视',
    imageUrl: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=600&auto=format&fit=crop',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    duration: '15:20',
    status: '4K 杜比视界',
    viewers: '82.3万次播放',
    desc: '历时五年横跨七大洲，用最细腻的镜头捕捉深海珊瑚、极地冰川与罕见野生动物的生存画卷，聆听大自然最原始的呼吸声。',
    publishDate: '2026-05-18',
    rating: 4.9,
    creator: 'BBC Earth',
    tags: ['纪录片', '生态环保', '震撼视觉']
  },
  {
    id: 'v6',
    title: '赛博朋克动作短片：《霓虹狂奔者2099》概念先导',
    category: 'premium-movie',
    categoryLabel: '优秀影视',
    imageUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=600&auto=format&fit=crop',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    duration: '03:15',
    status: '60FPS 极速',
    viewers: '28.9万次播放',
    desc: '雨夜的霓虹，高速飞驰的浮空摩托，义体改造武士的街头对决。顶尖视效团队打造的赛博世界极速动作场景。',
    publishDate: '2026-06-08',
    rating: 4.6,
    creator: 'NeonArts Studio',
    tags: ['赛博朋克', '动作科幻', '独立短片']
  },
  {
    id: 'v7',
    title: '2025 年度全球十佳微电影：黑白艺术剪辑合辑',
    category: 'past-featured',
    categoryLabel: '往期精选',
    imageUrl: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=600&auto=format&fit=crop',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    duration: '11:40',
    status: '大师剪辑',
    viewers: '19.4万次播放',
    desc: '荣获多项国际短片大奖的独立创作大成。深刻的哲思，极具张力的黑白光影构图，为您讲述关于时间、爱与宿命的故事。',
    publishDate: '2025-12-25',
    rating: 4.8,
    creator: 'Sundance Festival',
    tags: ['艺术短片', '电影剪辑', '黑白美学']
  },
  {
    id: 'v8',
    title: '经典回顾：柴可夫斯基《天鹅湖》芭蕾舞剧 1998 修复版',
    category: 'past-featured',
    categoryLabel: '往期精选',
    imageUrl: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=600&auto=format&fit=crop',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-orchestra-conductor-performing-with-musicians-40502-large.mp4',
    duration: '22:15',
    status: '经典修复 4K',
    viewers: '14.2万次播放',
    desc: '传奇芭蕾舞团黄金一代的经典之作。通过AI像素级修复与色彩校正技术，重现天鹅公主优雅轻盈的舞姿与圣洁空灵的舞台艺术。',
    publishDate: '2025-09-10',
    rating: 4.7,
    creator: '玛丽娅剧院芭蕾舞团',
    tags: ['芭蕾舞', '古典乐', '经典流传']
  },
  {
    id: 'v9',
    title: '往期特辑：极地深渊探索与人类最深潜水纪录片',
    category: 'past-featured',
    categoryLabel: '往期精选',
    imageUrl: 'https://images.unsplash.com/photo-1582967788606-a171c1080cb0?q=80&w=600&auto=format&fit=crop',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    duration: '09:50',
    status: '科普特辑',
    viewers: '22.8万次播放',
    desc: '潜入马里亚纳海沟10900米深处，记录人类科研船首次遭遇未知深海巨兽和发光生物群的宝贵影像，揭开地球最神秘面纱。',
    publishDate: '2025-05-14',
    rating: 4.8,
    creator: 'Discovery Channel',
    tags: ['海洋深渊', '地理科普', '人类纪录']
  }
];

interface VideosPageProps {
  isCloudflareLoaded: boolean;
}

export default function VideosPage({ isCloudflareLoaded }: VideosPageProps) {
  const [activeVideo, setActiveVideo] = useState<CustomVideoItem>(RICH_VIDEOS[0]);
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'global-show' | 'premium-movie' | 'past-featured'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Real video player states
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [isMuted, setIsMuted] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [showControls, setShowControls] = useState(true);
  const controlsTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Social interactions state
  const [likedVideos, setLikedVideos] = useState<Record<string, boolean>>({});
  const [videoLikes, setVideoLikes] = useState<Record<string, number>>({
    v1: 18452, v2: 12480, v3: 9840, v4: 85200, v5: 41250, v6: 15320, v7: 8540, v8: 6240, v9: 14850
  });
  const [ratingInput, setRatingInput] = useState<Record<string, number>>({});
  const [comments, setComments] = useState<Record<string, { id: string; user: string; content: string; time: string; avatar: string }[]>>({
    v1: [
      { id: '1', user: '音乐家肖恩', content: '这次的新年音乐会录制效果极佳，多重麦克风收音完美复现了金色大厅的声学空间感。', time: '5分钟前', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=100&auto=format&fit=crop' },
      { id: '2', user: '爱乐之城莉莉', content: '听到蓝色多瑙河响起的瞬间眼眶湿润了，经典的力量真的无法磨灭。', time: '1小时前', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop' }
    ],
    v4: [
      { id: '1', user: '科幻迷泰勒', content: '这个吸积盘黑洞概念设计太炸裂了！绝对是诺兰风格的完美继承。', time: '10分钟前', avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?q=80&w=100&auto=format&fit=crop' }
    ]
  });
  const [newComment, setNewComment] = useState('');
  const [showShareToast, setShowShareToast] = useState(false);

  // Reset player when source video changes
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.load();
      setIsPlaying(false);
      setCurrentTime(0);
      setDuration(0);
    }
  }, [activeVideo]);

  // Handle Play/Pause
  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play()
          .then(() => setIsPlaying(true))
          .catch(err => console.log('Playback error:', err));
      }
    }
  };

  // Time and Progress handlers
  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration || 0);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    setCurrentTime(time);
    if (videoRef.current) {
      videoRef.current.currentTime = time;
    }
  };

  // Volume Handlers
  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (videoRef.current) {
      videoRef.current.volume = val;
      videoRef.current.muted = val === 0;
    }
    setIsMuted(val === 0);
  };

  const toggleMute = () => {
    if (videoRef.current) {
      const nextMute = !isMuted;
      setIsMuted(nextMute);
      videoRef.current.muted = nextMute;
      if (!nextMute && volume === 0) {
        setVolume(0.5);
        videoRef.current.volume = 0.5;
      }
    }
  };

  // Speed Handlers
  const changeSpeed = (speed: number) => {
    setPlaybackRate(speed);
    if (videoRef.current) {
      videoRef.current.playbackRate = speed;
    }
  };

  // Fullscreen
  const handleFullscreen = () => {
    if (videoRef.current) {
      if (videoRef.current.requestFullscreen) {
        videoRef.current.requestFullscreen();
      }
    }
  };

  // Handle interaction functions
  const handleLike = (id: string) => {
    const isLiked = likedVideos[id];
    setLikedVideos(prev => ({ ...prev, [id]: !isLiked }));
    setVideoLikes(prev => ({
      ...prev,
      [id]: prev[id] + (isLiked ? -1 : 1)
    }));
  };

  const handleRate = (id: string, rating: number) => {
    setRatingInput(prev => ({ ...prev, [id]: rating }));
  };

  const handleShare = () => {
    const dummyUrl = `${window.location.origin}${window.location.pathname}#/videos?id=${activeVideo.id}`;
    navigator.clipboard.writeText(dummyUrl).then(() => {
      setShowShareToast(true);
      setTimeout(() => setShowShareToast(false), 3000);
    });
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    const currentVidComments = comments[activeVideo.id] || [];
    const updated = [
      {
        id: Date.now().toString(),
        user: '贵宾观众',
        content: newComment,
        time: '刚刚',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop'
      },
      ...currentVidComments
    ];

    setComments(prev => ({ ...prev, [activeVideo.id]: updated }));
    setNewComment('');
  };

  // Format seconds to MM:SS
  const formatTime = (timeInSecs: number) => {
    if (isNaN(timeInSecs)) return '00:00';
    const mins = Math.floor(timeInSecs / 60);
    const secs = Math.floor(timeInSecs % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Mouse activity tracker on the video player to fade out controls
  const handleMouseMove = () => {
    setShowControls(true);
    if (controlsTimeoutRef.current) {
      clearTimeout(controlsTimeoutRef.current);
    }
    controlsTimeoutRef.current = setTimeout(() => {
      if (isPlaying) {
        setShowControls(false);
      }
    }, 2500);
  };

  useEffect(() => {
    return () => {
      if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    };
  }, [isPlaying]);

  // Filters logic
  const filteredVideos = RICH_VIDEOS.filter(video => {
    const matchesCategory = selectedCategory === 'all' || video.category === selectedCategory;
    const matchesSearch = video.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          video.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())) ||
                          video.desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const selectAndScrollToVideo = (video: CustomVideoItem) => {
    setActiveVideo(video);
    setIsPlaying(false);
    const element = document.getElementById('featured-video-stage');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div className="space-y-8 pb-20 animate-fade-in" id="videos-page" onMouseMove={handleMouseMove}>
      
      {/* Toast Notification for sharing */}
      {showShareToast && (
        <div className="fixed top-6 right-6 z-50 flex items-center gap-2 bg-emerald-600 text-white px-4 py-3 rounded-2xl shadow-xl border border-emerald-500/30 animate-bounce">
          <Check className="w-4 h-4" />
          <span className="text-xs font-black">已成功复制该视频的尊享直链，快去分享给好友吧！</span>
        </div>
      )}

      {/* ==================== 1. Core Featured Stage (核心展示区) ==================== */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4" id="featured-video-stage">
        
        {/* Title branding header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-indigo-50 dark:bg-zinc-900 border border-indigo-100 dark:border-zinc-800 text-indigo-600 dark:text-indigo-400">
              <Film className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h1 className="text-lg sm:text-2xl font-black font-sans tracking-tight text-gray-900 dark:text-white">
                星视界数字巨幕厅
              </h1>
              <p className="text-[11px] text-gray-500 dark:text-zinc-400 font-sans mt-0.5">
                体验边缘缓存高动态音画渲染，随时畅享臻品视听盛宴。
              </p>
            </div>
          </div>

          {/* Quick search inside the video module */}
          <div className="relative w-full sm:w-72">
            <input
              type="text"
              placeholder="搜索演出、影视或关键词..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-3.5 py-2 pl-9 pr-8 text-xs rounded-xl bg-gray-50 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-gray-800 dark:text-zinc-100 shadow-sm"
            />
            <Search className="absolute left-3 top-2.5 w-3.5 h-3.5 text-gray-400" />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-2.5 text-[10px] text-gray-400 hover:text-gray-600 font-bold"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Cinematic theater backdrop container (核心展示视频周围特定背景图片) */}
        <div 
          className="relative rounded-3xl overflow-hidden shadow-[0_25px_60px_-15px_rgba(0,0,0,0.5)] border border-zinc-200 dark:border-zinc-800 p-4 sm:p-8 md:p-10 lg:p-14 flex flex-col items-center justify-center min-h-[480px] transition-all duration-500"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=1600&auto=format&fit=crop')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          {/* Immersive radial shadow to blend the seats realistically and pop the screen */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/45 to-black/90 pointer-events-none" />
          <div className="absolute inset-0 bg-radial-at-c from-transparent via-black/30 to-black/95 pointer-events-none" />

          {/* Spotlight overlay effect projection */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[300px] bg-indigo-500/5 blur-[120px] pointer-events-none" />

          {/* Core Player & Metadata Container */}
          <div className="relative z-10 w-full max-w-5xl flex flex-col lg:flex-row gap-6 items-stretch">
            
            {/* The Cinema Screen Box */}
            <div className="flex-1 flex flex-col justify-center">
              <div 
                className="relative aspect-video rounded-2xl overflow-hidden bg-black border-[3px] border-white/15 shadow-[0_0_40px_rgba(99,102,241,0.2)] group/player"
                onMouseMove={handleMouseMove}
              >
                {/* Simulated ambient light glow behind the screen (glows according to active video color) */}
                <div 
                  className="absolute inset-0 -z-10 opacity-30 blur-[40px] scale-105 pointer-events-none transition-all duration-700"
                  style={{
                    backgroundImage: `url('${activeVideo.imageUrl}')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                  }}
                />

                {/* Real video element */}
                <video
                  ref={videoRef}
                  src={activeVideo.videoUrl}
                  poster={activeVideo.imageUrl}
                  className="w-full h-full object-cover cursor-pointer"
                  onClick={togglePlay}
                  onTimeUpdate={handleTimeUpdate}
                  onLoadedMetadata={handleLoadedMetadata}
                  playsInline
                />

                {/* Big Center Play Overlay when paused */}
                {!isPlaying && (
                  <div 
                    onClick={togglePlay}
                    className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[2px] cursor-pointer transition-all hover:bg-black/30"
                  >
                    <button className="p-5 sm:p-6 rounded-full bg-indigo-600 hover:bg-indigo-500 hover:scale-105 text-white shadow-2xl border-2 border-white/25 transition-all">
                      <Play className="w-6 h-6 sm:w-8 sm:h-8 fill-current translate-x-0.5" />
                    </button>
                  </div>
                )}

                {/* Sleek Custom Control Panel overlaid on bottom */}
                <div className={`absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/90 via-black/65 to-transparent transition-all duration-300 ${showControls ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'}`}>
                  
                  {/* Timeline track progress */}
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[10px] text-gray-300 font-mono">{formatTime(currentTime)}</span>
                    <input
                      type="range"
                      min={0}
                      max={duration || 100}
                      value={currentTime}
                      onChange={handleSeek}
                      className="flex-1 h-1 bg-white/20 rounded-full appearance-none cursor-pointer accent-indigo-500 outline-none transition-all hover:h-1.5 [&::-webkit-slider-thumb]:w-2.5 [&::-webkit-slider-thumb]:h-2.5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:bg-indigo-500 [&::-webkit-slider-thumb]:rounded-full"
                    />
                    <span className="text-[10px] text-gray-300 font-mono">{formatTime(duration)}</span>
                  </div>

                  {/* Operational controls button set */}
                  <div className="flex items-center justify-between text-white">
                    <div className="flex items-center gap-4">
                      {/* Play/Pause toggle */}
                      <button 
                        onClick={togglePlay}
                        className="p-1 hover:text-indigo-400 transition-colors"
                      >
                        {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
                      </button>

                      {/* Volume cluster */}
                      <div className="flex items-center gap-1.5 group/vol">
                        <button onClick={toggleMute} className="p-1 hover:text-indigo-400 transition-colors">
                          {isMuted || volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                        </button>
                        <input
                          type="range"
                          min={0}
                          max={1}
                          step={0.05}
                          value={isMuted ? 0 : volume}
                          onChange={handleVolumeChange}
                          className="w-12 sm:w-16 h-1 bg-white/20 rounded-full appearance-none accent-white cursor-pointer group-hover/vol:w-20 transition-all duration-300"
                        />
                      </div>

                      {/* Video speed multiplier selector */}
                      <div className="flex items-center gap-1 text-[10px] bg-white/10 px-2 py-0.5 rounded-md font-mono">
                        <span className="text-gray-400">倍速:</span>
                        {[1, 1.5, 2].map(speed => (
                          <button
                            key={speed}
                            onClick={() => changeSpeed(speed)}
                            className={`px-1.5 py-0.5 rounded transition-all ${playbackRate === speed ? 'bg-indigo-600 text-white font-bold' : 'text-gray-300 hover:text-white'}`}
                          >
                            {speed}x
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      {/* Resolution HUD badge */}
                      <span className="text-[9px] font-bold font-mono bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-1.5 py-0.5 rounded tracking-widest">
                        {activeVideo.status}
                      </span>
                      {/* Fullscreen request trigger */}
                      <button onClick={handleFullscreen} className="p-1 hover:text-indigo-400 transition-colors">
                        <Maximize2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                </div>

              </div>
            </div>

            {/* Metainfo & Commentary Console (Glassmorphism overlay VIP cinema box look) */}
            <div className="w-full lg:w-[360px] flex flex-col justify-between bg-black/65 backdrop-blur-xl border border-white/10 rounded-2xl p-5 text-white shadow-xl space-y-4">
              
              {/* Creator, Title, Rating and Stats */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] bg-indigo-600/30 text-indigo-300 border border-indigo-500/20 font-black px-2 py-0.5 rounded uppercase tracking-wider">
                    {activeVideo.categoryLabel}
                  </span>
                  <div className="flex items-center gap-1 text-amber-400 font-mono text-xs">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <span className="font-bold">{activeVideo.rating}分</span>
                  </div>
                </div>

                <h2 className="text-sm sm:text-base font-black tracking-tight leading-snug line-clamp-2">
                  {activeVideo.title}
                </h2>

                <p className="text-[11px] text-gray-300 leading-relaxed font-sans line-clamp-3">
                  {activeVideo.desc}
                </p>

                {/* Tags bubble list */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {activeVideo.tags.map((t, i) => (
                    <span key={i} className="text-[9px] px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-gray-300">
                      #{t}
                    </span>
                  ))}
                </div>

                {/* Additional metadata row */}
                <div className="flex items-center justify-between text-[10px] text-gray-400 pt-2 border-t border-white/5 font-mono">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    <span>首发于 {activeVideo.publishDate}</span>
                  </span>
                  <span className="flex items-center gap-1 text-indigo-300">
                    <Award className="w-3 h-3" />
                    <span>制作: {activeVideo.creator}</span>
                  </span>
                </div>
              </div>

              {/* Social action icons row */}
              <div className="grid grid-cols-3 gap-2 border-y border-white/5 py-3">
                <button 
                  onClick={() => handleLike(activeVideo.id)}
                  className={`flex flex-col items-center justify-center py-1.5 rounded-xl transition-all cursor-pointer ${likedVideos[activeVideo.id] ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30' : 'bg-white/5 hover:bg-white/10 text-gray-300'}`}
                >
                  <Heart className={`w-4 h-4 mb-1 ${likedVideos[activeVideo.id] ? 'fill-current text-rose-500 animate-scale-up' : ''}`} />
                  <span className="text-[10px] font-mono">{videoLikes[activeVideo.id].toLocaleString()} 赞</span>
                </button>
                <button 
                  onClick={handleShare}
                  className="flex flex-col items-center justify-center py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 cursor-pointer"
                >
                  <Share2 className="w-4 h-4 mb-1" />
                  <span className="text-[10px]">转发链接</span>
                </button>
                <div className="flex flex-col items-center justify-center py-1.5 rounded-xl bg-white/5 text-gray-300">
                  <Eye className="w-4 h-4 mb-1 text-indigo-400" />
                  <span className="text-[10px] font-mono">{activeVideo.viewers}</span>
                </div>
              </div>

              {/* Dynamic Interactive Comments inside the console */}
              <div className="flex-1 flex flex-col justify-between space-y-3 overflow-hidden min-h-[140px]">
                <span className="text-[10px] font-bold text-gray-400 flex items-center gap-1.5 uppercase tracking-widest">
                  <MessageSquare className="w-3 h-3" />
                  <span>观众热评 ({(comments[activeVideo.id] || []).length})</span>
                </span>

                {/* Comments List flow container */}
                <div className="flex-1 overflow-y-auto space-y-2.5 max-h-[100px] pr-1 scrollbar-thin scrollbar-thumb-zinc-800">
                  {(comments[activeVideo.id] || []).length > 0 ? (
                    (comments[activeVideo.id] || []).map((comm) => (
                      <div key={comm.id} className="flex gap-2 text-[10px] items-start bg-white/5 p-2 rounded-xl border border-white/5">
                        <img src={comm.avatar} alt="avatar" className="w-6 h-6 rounded-full object-cover shrink-0" referrerPolicy="no-referrer" />
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-indigo-300">{comm.user}</span>
                            <span className="text-gray-500 font-mono text-[9px]">{comm.time}</span>
                          </div>
                          <p className="text-gray-200 font-sans leading-relaxed">{comm.content}</p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="h-full flex items-center justify-center py-6 text-center">
                      <span className="text-[10px] text-gray-500">快来抢沙发，写下你的精彩影评吧...</span>
                    </div>
                  )}
                </div>

                {/* Write Comment Form */}
                <form onSubmit={handleAddComment} className="flex gap-1.5 items-center">
                  <input
                    type="text"
                    placeholder="添加影评意见..."
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    className="flex-1 px-3 py-1.5 text-[11px] rounded-xl bg-white/10 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                  <button
                    type="submit"
                    className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-[10px] font-bold transition-all shrink-0 cursor-pointer"
                  >
                    发送
                  </button>
                </form>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* ==================== 2. Video Category Filtering Tabs (视频分类) ==================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-white dark:bg-zinc-900 border border-gray-150 dark:border-zinc-800 p-4 rounded-2xl shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
          
          <div className="flex items-center gap-2 self-start md:self-auto">
            <Compass className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <span className="text-xs sm:text-sm font-black text-gray-800 dark:text-zinc-100 font-sans">
              视频分类检索
            </span>
          </div>

          {/* Clean Horizontal Filter Tags */}
          <div className="flex flex-wrap gap-2 w-full md:w-auto">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${selectedCategory === 'all' ? 'bg-indigo-600 text-white shadow-sm' : 'bg-gray-50 dark:bg-zinc-800 hover:bg-gray-100 text-gray-600 dark:text-zinc-300'}`}
            >
              🌟 全部视频
            </button>
            <button
              onClick={() => setSelectedCategory('global-show')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${selectedCategory === 'global-show' ? 'bg-indigo-600 text-white shadow-sm' : 'bg-gray-50 dark:bg-zinc-800 hover:bg-gray-100 text-gray-600 dark:text-zinc-300'}`}
            >
              🎭 全球演出
            </button>
            <button
              onClick={() => setSelectedCategory('premium-movie')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${selectedCategory === 'premium-movie' ? 'bg-indigo-600 text-white shadow-sm' : 'bg-gray-50 dark:bg-zinc-800 hover:bg-gray-100 text-gray-600 dark:text-zinc-300'}`}
            >
              🎬 优秀影视
            </button>
            <button
              onClick={() => setSelectedCategory('past-featured')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${selectedCategory === 'past-featured' ? 'bg-indigo-600 text-white shadow-sm' : 'bg-gray-50 dark:bg-zinc-800 hover:bg-gray-100 text-gray-600 dark:text-zinc-300'}`}
            >
              ⏳ 往期精选
            </button>
          </div>

          <span className="text-[10px] text-gray-400 dark:text-zinc-500 font-mono self-end md:self-auto">
            共检索出 {filteredVideos.length} 款视频
          </span>
        </div>

      </section>

      {/* ==================== 3. Categorized Lists & Bento Display Sections ==================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {isCloudflareLoaded ? (
          <>
            {/* 1. Global Performances Shelf (全球演出) */}
            {(selectedCategory === 'all' || selectedCategory === 'global-show') && (
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-gray-100 dark:border-zinc-800">
                  <div className="flex items-center gap-2">
                    <span className="text-base sm:text-lg font-black text-gray-900 dark:text-white flex items-center gap-1.5">
                      <span className="text-indigo-600 dark:text-indigo-400">🎭</span> 全球演出
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 font-mono">
                      LIVE PERFORMANCES
                    </span>
                  </div>
                  {selectedCategory === 'all' && (
                    <button 
                      onClick={() => setSelectedCategory('global-show')}
                      className="text-xs text-indigo-600 hover:text-indigo-500 flex items-center gap-0.5 font-bold cursor-pointer"
                    >
                      <span>查看全部</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredVideos
                    .filter(v => v.category === 'global-show')
                    .map(video => renderVideoCard(video))}
                </div>
              </div>
            )}

            {/* 2. Outstanding Films Shelf (优秀影视) */}
            {(selectedCategory === 'all' || selectedCategory === 'premium-movie') && (
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-gray-100 dark:border-zinc-800">
                  <div className="flex items-center gap-2">
                    <span className="text-base sm:text-lg font-black text-gray-900 dark:text-white flex items-center gap-1.5">
                      <span className="text-emerald-500">🎬</span> 优秀影视
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 font-mono">
                      OUTSTANDING MOVIES
                    </span>
                  </div>
                  {selectedCategory === 'all' && (
                    <button 
                      onClick={() => setSelectedCategory('premium-movie')}
                      className="text-xs text-indigo-600 hover:text-indigo-500 flex items-center gap-0.5 font-bold cursor-pointer"
                    >
                      <span>查看全部</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredVideos
                    .filter(v => v.category === 'premium-movie')
                    .map(video => renderVideoCard(video))}
                </div>
              </div>
            )}

            {/* 3. Past Highlights Shelf (往期精选) */}
            {(selectedCategory === 'all' || selectedCategory === 'past-featured') && (
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-gray-100 dark:border-zinc-800">
                  <div className="flex items-center gap-2">
                    <span className="text-base sm:text-lg font-black text-gray-900 dark:text-white flex items-center gap-1.5">
                      <span className="text-amber-500">⏳</span> 往期精选
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400 font-mono">
                      PAST ARCHIVES
                    </span>
                  </div>
                  {selectedCategory === 'all' && (
                    <button 
                      onClick={() => setSelectedCategory('past-featured')}
                      className="text-xs text-indigo-600 hover:text-indigo-500 flex items-center gap-0.5 font-bold cursor-pointer"
                    >
                      <span>查看全部</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredVideos
                    .filter(v => v.category === 'past-featured')
                    .map(video => renderVideoCard(video))}
                </div>
              </div>
            )}

            {filteredVideos.length === 0 && (
              <div className="text-center py-20 bg-gray-50 dark:bg-zinc-900/10 rounded-3xl border border-dashed border-gray-200 dark:border-zinc-800 space-y-3">
                <Compass className="w-10 h-10 text-gray-400 mx-auto" />
                <p className="text-sm text-gray-500 dark:text-gray-400 font-sans font-medium">
                  没有找到符合当前筛选条件的特色视频
                </p>
                <p className="text-xs text-gray-400 font-sans">
                  您可以尝试换个搜索关键词，或者在上方点击切换其他分类
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('all');
                  }}
                  className="mt-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl text-xs transition-all cursor-pointer shadow-xs"
                >
                  重置分类检索
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="py-20 text-center text-gray-400">
            暂无点播视频内容
          </div>
        )}
      </section>

    </div>
  );

  // Helper video card renderer
  function renderVideoCard(video: CustomVideoItem) {
    const isCurrentActive = activeVideo.id === video.id;
    const isLiked = likedVideos[video.id];

    return (
      <div
        key={video.id}
        onClick={() => selectAndScrollToVideo(video)}
        className={`flex flex-col justify-between bg-white dark:bg-zinc-900 border rounded-2xl overflow-hidden transition-all duration-300 cursor-pointer shadow-sm group relative ${isCurrentActive ? 'border-indigo-500 ring-2 ring-indigo-500/20 shadow-md' : 'border-gray-150 dark:border-zinc-800 hover:-translate-y-1 hover:shadow-md'}`}
      >
        <div>
          {/* Card Image Cover and duration badge */}
          <div className="relative aspect-video overflow-hidden bg-zinc-950">
            <img
              src={video.imageUrl}
              alt={video.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
              referrerPolicy="no-referrer"
            />
            {/* Dark glassmorphic overlay on hover */}
            <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <div className="p-3.5 rounded-full bg-white/20 text-white backdrop-blur-sm border border-white/30 scale-90 group-hover:scale-100 transition-all">
                <Play className="w-5 h-5 fill-current" />
              </div>
            </div>

            {/* Video duration badge */}
            <span className="absolute bottom-3 right-3 bg-black/65 backdrop-blur-md text-white text-[10px] font-mono px-2 py-0.5 rounded flex items-center gap-1 font-bold">
              <Clock className="w-3 h-3" />
              <span>{video.duration}</span>
            </span>

            {/* Top Tag category */}
            <span className="absolute top-3 left-3 bg-indigo-600 text-white text-[9px] font-black font-sans px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow-md">
              {video.categoryLabel}
            </span>

            {/* Active streaming highlight bar */}
            {isCurrentActive && (
              <span className="absolute top-3 right-3 bg-emerald-500 text-white text-[9px] font-bold px-2 py-0.5 rounded flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                <span>正在播放</span>
              </span>
            )}
          </div>

          {/* Video Metadata Content */}
          <div className="p-4 space-y-2.5">
            <h3 className="text-xs sm:text-sm font-black text-gray-900 dark:text-white leading-snug line-clamp-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
              {video.title}
            </h3>

            <p className="text-[11px] text-gray-500 dark:text-zinc-400 leading-relaxed line-clamp-2 font-sans">
              {video.desc}
            </p>
          </div>
        </div>

        {/* Footer info box */}
        <div className="p-4 pt-3 border-t border-gray-50 dark:border-zinc-850 flex items-center justify-between text-[10px] text-gray-400 font-mono">
          <span className="flex items-center gap-1">
            <Eye className="w-3.5 h-3.5 text-indigo-500" />
            <span>{video.viewers}</span>
          </span>

          <div className="flex items-center gap-2.5" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => handleLike(video.id)}
              className="hover:text-rose-500 flex items-center gap-1"
            >
              <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-rose-500 text-rose-500' : ''}`} />
              <span>{videoLikes[video.id]}</span>
            </button>
            <div className="flex items-center gap-0.5 text-amber-500 font-bold">
              <Star className="w-3 h-3 fill-current" />
              <span>{video.rating}</span>
            </div>
          </div>
        </div>

      </div>
    );
  }
}
