import React, { useState } from 'react';
import { Camera, Layers, Compass, ExternalLink, Heart } from 'lucide-react';

export default function ShowcaseContent() {
  const [activeTab, setActiveTab] = useState<'all' | 'photo' | 'web' | 'concept'>('all');
  const [likedItems, setLikedItems] = useState<Record<string, boolean>>({});

  const toggleLike = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setLikedItems(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const showcaseItems = [
    {
      id: 'ps1',
      type: 'photo',
      title: '赛步朋克深渊 (Cyberpunk Deep)',
      imageUrl: 'https://images.unsplash.com/photo-1515621061946-eff1c2a352bd?q=80&w=800&auto=format&fit=crop',
      category: '风光摄影',
      views: '12,450',
      description: '繁华都市霓虹与深夜雨滴的自然折射，诠释人与建筑的几何边界。'
    },
    {
      id: 'ps2',
      type: 'web',
      title: '高容灾边缘缓存渲染引擎',
      imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop',
      category: '前端工程',
      views: '8,920',
      description: '极速毫秒级加载与灾备无感切换的轻量静态组件路由系统。'
    },
    {
      id: 'ps3',
      type: 'concept',
      title: '高维空间折叠构想',
      imageUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800&auto=format&fit=crop',
      category: '概念设计',
      views: '4,150',
      description: '探索三维媒介与数字化拟态质感在多媒体画廊上的融合实践。'
    },
    {
      id: 'ps4',
      type: 'photo',
      title: '雪落北境 (Northern Snow)',
      imageUrl: 'https://images.unsplash.com/photo-1483168527879-c66136b56105?q=80&w=800&auto=format&fit=crop',
      category: '风光摄影',
      views: '6,380',
      description: '寂静雪原里的唯一常绿松树，呈现极简主义与大自然生命力的拉扯。'
    }
  ];

  const filteredItems = activeTab === 'all' 
    ? showcaseItems 
    : showcaseItems.filter(item => item.type === activeTab);

  return (
    <div className="space-y-8 pb-16 animate-fade-in" id="showcase-content">
      
      <section className="py-4 bg-gray-50/50 dark:bg-zinc-900/10 transition-colors duration-300 border-b border-gray-100 dark:border-zinc-900" id="showcase">
        <div className="max-w-[1650px] mx-auto px-3 sm:px-4 md:px-6">
          
          {/* Visual Profile Intro Header */}
          <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-gray-100 dark:border-zinc-800 p-6 md:p-8 flex flex-col md:flex-row items-center gap-6 shadow-sm mb-8">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden bg-indigo-100 border-4 border-indigo-50 dark:border-zinc-800 flex-shrink-0">
              <img 
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300&auto=format&fit=crop" 
                alt="Avatar" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="text-center md:text-left space-y-1">
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white font-sans">
                数字艺术家 & 资深多媒体开发者
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 font-sans leading-relaxed max-w-2xl">
                专注于边缘计算（Edge Computing）、超高清4K/8K视频流托管分发，以及极致流畅、高容灾前端响应式门户的研究与搭建。本站为个人多媒体创新实验空间。
              </p>
              <div className="pt-2 flex flex-wrap justify-center md:justify-start gap-3 text-[11px] text-gray-400 font-mono">
                <span className="flex items-center gap-1"><Camera className="w-3.5 h-3.5 text-indigo-500" /> 120+ 拍摄作品</span>
                <span className="text-gray-200 dark:text-zinc-800">|</span>
                <span className="flex items-center gap-1"><Layers className="w-3.5 h-3.5 text-indigo-500" /> 40+ 开源贡献</span>
                <span className="text-gray-200 dark:text-zinc-800">|</span>
                <span className="flex items-center gap-1"><Compass className="w-3.5 h-3.5 text-indigo-500" /> 亚太边缘架构</span>
              </div>
            </div>
          </div>

          {/* Filter Navigation Tabs */}
          <div className="flex items-center justify-between mb-6 flex-wrap gap-4 border-b border-gray-100 dark:border-zinc-850 pb-4">
            <div className="flex items-center gap-1 bg-gray-100/80 dark:bg-zinc-900/80 p-1 rounded-xl">
              {(['all', 'photo', 'web', 'concept'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    activeTab === tab
                      ? 'bg-white dark:bg-zinc-800 text-indigo-600 dark:text-indigo-400 shadow-sm'
                      : 'text-gray-500 hover:text-gray-800 dark:hover:text-zinc-200'
                  }`}
                >
                  {tab === 'all' && '全部创作'}
                  {tab === 'photo' && '视觉摄影'}
                  {tab === 'web' && '代码工程'}
                  {tab === 'concept' && '未来概念'}
                </button>
              ))}
            </div>

            <span className="text-[10px] font-mono text-gray-400 dark:text-gray-500 uppercase tracking-widest hidden sm:inline">
              CREATIVE PORTFOLIO MATRIX
            </span>
          </div>

          {/* Dynamic Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" id="personal-showcase-grid">
            {filteredItems.map((item) => (
              <div 
                key={item.id}
                className="bg-white dark:bg-zinc-900 rounded-2xl border border-gray-100 dark:border-zinc-800/80 overflow-hidden shadow-sm group hover:-translate-y-0.5 transition-all duration-300"
              >
                {/* Image Banner */}
                <div className="h-44 overflow-hidden relative bg-zinc-100">
                  <img 
                    src={item.imageUrl} 
                    alt={item.title} 
                    className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-3 left-3 bg-indigo-600 text-white font-mono text-[9px] font-bold px-2 py-0.5 rounded uppercase">
                    {item.category}
                  </span>

                  <button 
                    onClick={(e) => toggleLike(item.id, e)}
                    className="absolute top-3 right-3 p-1.5 rounded-full bg-black/40 backdrop-blur-sm text-white hover:bg-black/60 transition-colors cursor-pointer"
                    aria-label="Like"
                  >
                    <Heart className={`w-3.5 h-3.5 ${likedItems[item.id] ? 'fill-rose-500 text-rose-500' : 'text-white'}`} />
                  </button>
                </div>

                {/* Textual descriptions */}
                <div className="p-4 flex flex-col justify-between h-40">
                  <div className="space-y-1">
                    <h4 className="text-sm font-bold text-gray-900 dark:text-white line-clamp-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors font-sans">
                      {item.title}
                    </h4>
                    <p className="text-[11px] text-gray-500 dark:text-gray-400 line-clamp-2 leading-relaxed font-sans font-light">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-gray-50 dark:border-zinc-800/60 flex items-center justify-between text-[11px]">
                    <span className="text-gray-400 font-mono">浏览数: {item.views}</span>
                    <span className="text-indigo-600 dark:text-indigo-400 font-bold font-sans flex items-center gap-1 group-hover:underline">
                      查看详情 <ExternalLink className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
}
