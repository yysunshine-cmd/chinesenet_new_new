import React from 'react';
import { NEWS_DATA, MEDIA_DATA, GALLERY_PROMO_DATA, SHOP_PROMO_DATA } from '../../data';
import { LINK_KEYS, getAppLink } from '../../links';
import BlankBlock from '../../components/BlankBlock';
import { 
  Play, 
  Tag, 
  ShoppingCart, 
  Video, 
  Tv, 
  Radio, 
  Eye, 
  Calendar, 
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import HomeSection from './HomeSection';
import ToolsContent from '../tools/ToolsContent';
import AboutContent from '../about/AboutContent';

interface HomePageProps {
  isCloudflareLoaded: boolean;
}

export default function HomePage({ isCloudflareLoaded }: HomePageProps) {
  // Extract raw media lists for the side-by-side display
  const videoItem = MEDIA_DATA.find(item => item.type === 'video');
  const tvItem = MEDIA_DATA.find(item => item.type === 'tv');
  const liveItem = MEDIA_DATA.find(item => item.type === 'live');

  // Showcase items for horizontal sliding portfolio preview
  const showcaseItems = [
    {
      id: 'ps1',
      type: 'photo',
      title: '赛博朋克深渊 (Cyberpunk Deep)',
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

  return (
    <div className="space-y-12 pb-16 animate-fade-in" id="homepage-container">
      
      {/* 1. 横向滑动板块 (Horizontal Slider) */}
      <section id="home-slider" className="mt-4">
        <HomeSection isCloudflareLoaded={isCloudflareLoaded} />
      </section>

      {/* 2. 图片摄影板块 (Photo Gallery Promo) */}
      <section id="home-gallery-promo" className="max-w-[1650px] mx-auto px-3 sm:px-4 md:px-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-6 bg-indigo-600 rounded-full" />
            <h2 className="text-xl sm:text-2xl font-black tracking-tight font-sans text-gray-900 dark:text-white">
              图片摄影精选
            </h2>
          </div>
          <a 
            href={getAppLink(LINK_KEYS.NAV_GALLERY)} 
            className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-0.5 font-sans"
          >
            <span>进入图片库</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {isCloudflareLoaded ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <a 
              href={getAppLink(LINK_KEYS.NAV_GALLERY)}
              className="lg:col-span-7 relative rounded-2xl overflow-hidden shadow-sm border border-gray-100 dark:border-zinc-800 bg-zinc-950 group h-64 sm:h-80 block cursor-pointer"
            >
              <img
                src={GALLERY_PROMO_DATA.imageUrl}
                alt={GALLERY_PROMO_DATA.title}
                className="w-full h-full object-cover group-hover:scale-[1.01] transition-transform duration-700 ease-out"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <span className="text-[9px] bg-indigo-600/95 backdrop-blur-sm px-2 py-0.5 rounded font-bold uppercase tracking-wider mb-2 inline-block font-mono">
                  {GALLERY_PROMO_DATA.subtitle}
                </span>
                <h3 className="text-base sm:text-lg font-bold font-sans tracking-tight text-white leading-tight">
                  {GALLERY_PROMO_DATA.title}
                </h3>
              </div>
            </a>

            <div className="lg:col-span-5 bg-gray-50 dark:bg-zinc-900/30 rounded-2xl border border-gray-100 dark:border-zinc-850 p-6 flex flex-col justify-center">
              <h3 className="text-lg font-bold font-sans text-gray-900 dark:text-white leading-snug">
                探索极美风光 极致视觉加载体验
              </h3>
              <p className="mt-3 text-xs sm:text-sm text-gray-500 dark:text-gray-400 font-sans leading-relaxed">
                {GALLERY_PROMO_DATA.description}
              </p>
              <div className="flex flex-wrap gap-1.5 mt-4">
                {GALLERY_PROMO_DATA.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-0.5 bg-white dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 text-gray-600 dark:text-gray-300 rounded text-[11px] font-medium font-sans"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <BlankBlock heightClass="h-64 sm:h-80" label="暂无图片摄影数据" />
        )}
      </section>

      {/* 3. 购物板块 (Shopping Promo) */}
      <section id="home-shop-promo" className="max-w-[1650px] mx-auto px-3 sm:px-4 md:px-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-6 bg-indigo-600 rounded-full" />
            <h2 className="text-xl sm:text-2xl font-black tracking-tight font-sans text-gray-900 dark:text-white">
              特惠购物
            </h2>
          </div>
          <a 
            href={getAppLink(LINK_KEYS.NAV_SHOP)} 
            className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-0.5 font-sans"
          >
            <span>进入商店</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {isCloudflareLoaded ? (
          <div 
            className="relative rounded-2xl overflow-hidden shadow-sm border border-gray-100 dark:border-zinc-800 bg-zinc-900 h-64 sm:h-72 md:h-80 group cursor-pointer"
            onClick={() => window.location.hash = getAppLink(LINK_KEYS.NAV_SHOP)}
          >
            <img
              src={SHOP_PROMO_DATA.imageUrl}
              alt={SHOP_PROMO_DATA.title}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.01] transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/40 to-transparent" />

            <div className="absolute inset-0 p-6 flex flex-col justify-between text-white z-10 pointer-events-none">
              <div className="flex items-start justify-between">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-rose-600 text-white font-bold text-[10px] uppercase tracking-wide rounded-full shadow-md">
                  <Tag className="w-3 h-3" />
                  <span>{SHOP_PROMO_DATA.discount}</span>
                </span>
                <span className="text-[10px] font-mono font-bold text-gray-300 tracking-widest uppercase">
                  {SHOP_PROMO_DATA.overlayText}
                </span>
              </div>

              <div className="max-w-xl">
                <span className="text-[10px] font-semibold text-indigo-300 tracking-wider uppercase">
                  {SHOP_PROMO_DATA.subtitle}
                </span>
                <h3 className="text-lg sm:text-2xl font-bold tracking-tight font-sans text-white mt-1 leading-tight">
                  {SHOP_PROMO_DATA.title}
                </h3>
                <p className="mt-1.5 text-xs text-gray-300 font-sans max-w-md hidden sm:block">
                  精选海内外奢华潮牌，尊享极速达空运服务，支持7天无理由退换。
                </p>
                <div className="mt-4 flex items-center gap-3">
                  <div className="flex items-baseline gap-1">
                    <span className="text-xs text-gray-400">专享价</span>
                    <span className="text-base sm:text-lg font-bold font-mono text-emerald-400">{SHOP_PROMO_DATA.price}</span>
                  </div>
                  <span className="px-4 py-1.5 rounded-xl bg-indigo-600 text-white text-xs font-bold shadow-md flex items-center gap-1">
                    <ShoppingCart className="w-3 h-3" />
                    <span>立即订购</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <BlankBlock heightClass="h-64 sm:h-72" label="暂无购物大促数据" />
        )}
      </section>

      {/* 4. 新闻板块 (News Section) */}
      <section id="home-news-feed" className="max-w-[1650px] mx-auto px-3 sm:px-4 md:px-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-6 bg-indigo-600 rounded-full" />
            <h2 className="text-xl sm:text-2xl font-black tracking-tight font-sans text-gray-900 dark:text-white">
              新闻资讯动态
            </h2>
          </div>
          <a 
            href={getAppLink(LINK_KEYS.NAV_NEWS)} 
            className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-0.5 font-sans"
          >
            <span>更多新闻</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {isCloudflareLoaded ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {NEWS_DATA.slice(0, 3).map((news) => (
              <a
                key={news.id}
                href={getAppLink(LINK_KEYS.NAV_NEWS)}
                className="flex flex-col bg-white dark:bg-zinc-900 rounded-2xl border border-gray-100 dark:border-zinc-800 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 group cursor-pointer"
              >
                <div className="h-40 overflow-hidden relative">
                  <img
                    src={news.imageUrl}
                    alt={news.title}
                    className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3 bg-indigo-600 text-white font-bold text-[9px] px-2 py-0.5 rounded font-mono">
                    {news.source}
                  </div>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-1 text-[10px] text-gray-400 font-mono">
                      <Calendar className="w-3 h-3" />
                      <span>{news.date}</span>
                    </div>
                    <h3 className="mt-2 text-xs sm:text-sm font-bold text-gray-900 dark:text-white line-clamp-2 leading-snug group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors font-sans">
                      {news.title}
                    </h3>
                    <p className="mt-1 text-[11px] text-gray-500 dark:text-gray-400 line-clamp-2 font-sans font-light">
                      {news.summary}
                    </p>
                  </div>
                  <div className="mt-3 pt-2.5 border-t border-gray-50 dark:border-zinc-850 flex items-center justify-between text-[11px] text-indigo-600 dark:text-indigo-400 font-bold font-sans">
                    <span>阅读全文</span>
                    <ExternalLink className="w-3 h-3" />
                  </div>
                </div>
              </a>
            ))}
          </div>
        ) : (
          <BlankBlock heightClass="h-48" label="暂无新闻资讯数据" />
        )}
      </section>

      {/* 5. 视频、电视台、直播 (三个板块横向排布 side-by-side) */}
      <section id="home-media-mux" className="max-w-[1650px] mx-auto px-3 sm:px-4 md:px-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-6 bg-indigo-600 rounded-full" />
            <h2 className="text-xl sm:text-2xl font-black tracking-tight font-sans text-gray-900 dark:text-white">
              多媒体分发矩阵
            </h2>
          </div>
        </div>

        {isCloudflareLoaded ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Box 1: 视频 */}
            {videoItem && (
              <a
                href={getAppLink(LINK_KEYS.NAV_VIDEOS)}
                className="bg-gray-50 dark:bg-zinc-900/40 rounded-2xl border border-gray-100 dark:border-zinc-800 p-4 flex flex-col justify-between hover:scale-[1.01] transition-all duration-300 cursor-pointer shadow-sm group"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="inline-flex items-center gap-1 font-bold text-indigo-600 dark:text-indigo-400 font-mono text-xs">
                      <Video className="w-4 h-4" />
                      <span className="font-sans text-[11px] text-gray-500">点播视频</span>
                    </span>
                    <span className="text-[10px] text-gray-400 font-mono flex items-center gap-1">
                      <Eye className="w-3 h-3" />
                      {videoItem.viewers}
                    </span>
                  </div>

                  <div className="relative rounded-xl overflow-hidden aspect-video bg-black shadow-sm">
                    <img
                      src={videoItem.imageUrl}
                      alt={videoItem.title}
                      className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                      <div className="p-3 rounded-full bg-white/20 backdrop-blur-md text-white border border-white/20">
                        <Play className="w-4 h-4 fill-current" />
                      </div>
                    </div>
                  </div>

                  <h3 className="mt-3 text-xs sm:text-sm font-bold text-gray-900 dark:text-white font-sans line-clamp-2">
                    {videoItem.title}
                  </h3>
                </div>
                <div className="mt-4 pt-2 border-t border-gray-100 dark:border-zinc-800 text-center text-xs font-bold text-indigo-600 dark:text-indigo-400">
                  点击进入视频库
                </div>
              </a>
            )}

            {/* Box 2: 电视台 */}
            {tvItem && (
              <a
                href={getAppLink(LINK_KEYS.NAV_TV)}
                className="bg-gray-50 dark:bg-zinc-900/40 rounded-2xl border border-gray-100 dark:border-zinc-800 p-4 flex flex-col justify-between hover:scale-[1.01] transition-all duration-300 cursor-pointer shadow-sm group"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="inline-flex items-center gap-1 font-bold text-amber-600 dark:text-amber-400 font-mono text-xs">
                      <Tv className="w-4 h-4" />
                      <span className="font-sans text-[11px] text-gray-500">卫星电视台</span>
                    </span>
                    <span className="text-[10px] text-gray-400 font-mono flex items-center gap-1">
                      <Eye className="w-3 h-3" />
                      {tvItem.viewers}
                    </span>
                  </div>

                  <div className="relative rounded-xl overflow-hidden aspect-video bg-black shadow-sm">
                    <img
                      src={tvItem.imageUrl}
                      alt={tvItem.title}
                      className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                      <div className="p-3 rounded-full bg-white/20 backdrop-blur-md text-white border border-white/20">
                        <Play className="w-4 h-4 fill-current animate-pulse" />
                      </div>
                    </div>
                  </div>

                  <h3 className="mt-3 text-xs sm:text-sm font-bold text-gray-900 dark:text-white font-sans line-clamp-2">
                    {tvItem.title}
                  </h3>
                </div>
                <div className="mt-4 pt-2 border-t border-gray-100 dark:border-zinc-800 text-center text-xs font-bold text-amber-600 dark:text-amber-400">
                  点击观看电视联播
                </div>
              </a>
            )}

            {/* Box 3: 直播 */}
            {liveItem && (
              <a
                href={getAppLink(LINK_KEYS.NAV_TV)}
                className="bg-gray-50 dark:bg-zinc-900/40 rounded-2xl border border-gray-100 dark:border-zinc-800 p-4 flex flex-col justify-between hover:scale-[1.01] transition-all duration-300 cursor-pointer shadow-sm group"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="inline-flex items-center gap-1 font-bold text-emerald-600 dark:text-emerald-400 font-mono text-xs">
                      <Radio className="w-4 h-4 text-emerald-500 animate-pulse" />
                      <span className="font-sans text-[11px] text-gray-500">户外直播</span>
                    </span>
                    <span className="text-[10px] text-gray-400 font-mono flex items-center gap-1">
                      <Eye className="w-3 h-3" />
                      {liveItem.viewers}
                    </span>
                  </div>

                  <div className="relative rounded-xl overflow-hidden aspect-video bg-black shadow-sm">
                    <img
                      src={liveItem.imageUrl}
                      alt={liveItem.title}
                      className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                      <span className="absolute top-2 right-2 bg-rose-600 text-white font-mono text-[8px] font-bold px-1.5 py-0.5 rounded animate-pulse">
                        LIVE
                      </span>
                      <div className="p-3 rounded-full bg-white/20 backdrop-blur-md text-white border border-white/20">
                        <Play className="w-4 h-4 fill-current" />
                      </div>
                    </div>
                  </div>

                  <h3 className="mt-3 text-xs sm:text-sm font-bold text-gray-900 dark:text-white font-sans line-clamp-2">
                    {liveItem.title}
                  </h3>
                </div>
                <div className="mt-4 pt-2 border-t border-gray-100 dark:border-zinc-800 text-center text-xs font-bold text-emerald-600 dark:text-emerald-400">
                  点击进入直播频道
                </div>
              </a>
            )}

          </div>
        ) : (
          <BlankBlock heightClass="h-48" label="暂无音视频分发数据" />
        )}
      </section>

      {/* 6. 个人展示 (只有可横向滑动的内容展示，没有账户和分类，点击内容跳转到个人展示页面) */}
      <section id="home-showcase-promo" className="max-w-[1650px] mx-auto px-3 sm:px-4 md:px-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-6 bg-indigo-600 rounded-full" />
            <h2 className="text-xl sm:text-2xl font-black tracking-tight font-sans text-gray-900 dark:text-white">
              个人作品展示精选
            </h2>
          </div>
          <a 
            href={getAppLink(LINK_KEYS.NAV_SHOWCASE)} 
            className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-0.5 font-sans"
          >
            <span>进入展示页</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="overflow-x-auto scrollbar-none flex flex-row gap-6 py-2 select-none" id="home-showcase-slider">
          {showcaseItems.map((item) => (
            <div
              key={item.id}
              onClick={() => {
                window.location.hash = getAppLink(LINK_KEYS.NAV_SHOWCASE);
              }}
              className="w-[280px] sm:w-[350px] md:w-[380px] flex-shrink-0 bg-white dark:bg-zinc-900 rounded-2xl border border-gray-100 dark:border-zinc-800/80 overflow-hidden shadow-sm hover:scale-[1.01] transition-transform duration-300 cursor-pointer group"
            >
              {/* Image Banner */}
              <div className="h-44 overflow-hidden relative bg-zinc-100">
                <img 
                  src={item.imageUrl} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-3 left-3 bg-indigo-600 text-white font-mono text-[9px] font-bold px-2 py-0.5 rounded uppercase">
                  {item.category}
                </span>
                <span className="absolute top-3 right-3 p-1.5 rounded-full bg-black/40 backdrop-blur-sm text-white text-[10px] font-mono">
                  ★ 精选
                </span>
              </div>

              {/* Textual descriptions */}
              <div className="p-4 flex flex-col justify-between h-36">
                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-gray-900 dark:text-white line-clamp-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors font-sans">
                    {item.title}
                  </h4>
                  <p className="text-[11px] text-gray-500 dark:text-gray-400 line-clamp-2 leading-relaxed font-sans font-light font-sans">
                    {item.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-gray-50 dark:border-zinc-800/60 flex items-center justify-between text-[11px]">
                  <span className="text-gray-400 font-mono">浏览数: {item.views}</span>
                  <span className="text-indigo-600 dark:text-indigo-400 font-bold font-sans flex items-center gap-1 group-hover:underline">
                    查看详情 <ExternalLink className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
