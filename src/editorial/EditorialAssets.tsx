import React from 'react';
import { Sparkles, ShieldCheck, Download, Flame, HelpCircle, Info, Radio, Terminal, AlertCircle, Video, Film, ShoppingBag } from 'lucide-react';

/* ==========================================
   1. EDITORIAL HEADER BANNERS (页面顶部文字介绍)
   ========================================== */

/**
 * Gallery Page Editorial Header
 */
export function GalleryHeader() {
  return (
    <section className="bg-gradient-to-b from-indigo-50/50 to-transparent dark:from-indigo-950/20 dark:to-transparent py-10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 dark:bg-zinc-900 border border-indigo-100 dark:border-zinc-800 text-indigo-600 dark:text-indigo-400 text-xs font-bold font-mono">
          <Sparkles className="w-3.5 h-3.5 animate-pulse text-indigo-500" />
          <span>4K/8K ULTRA HIGH-DEFINITION IMAGE BLUEPRINTS</span>
        </div>

        <h1 className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight font-sans text-gray-900 dark:text-white leading-tight max-w-3xl mx-auto">
          极光之境：精品数字多媒体艺术画廊
        </h1>

        <p className="text-xs sm:text-sm md:text-base text-gray-500 dark:text-gray-400 max-w-2xl mx-auto font-sans leading-relaxed">
          所有画廊相册均支持按人物、时间与智能标签秒级检索分发。双击或点击相册查看高清细节。
        </p>
      </div>
    </section>
  );
}

/**
 * News Page Editorial Header
 */
export function NewsHeader() {
  return (
    <section className="bg-gradient-to-b from-indigo-50/50 to-transparent dark:from-indigo-950/20 dark:to-transparent py-10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <div className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-indigo-50 dark:bg-zinc-900 border border-indigo-100 dark:border-zinc-850 text-indigo-600 dark:text-indigo-400 text-xs font-bold font-mono">
          <Flame className="w-3.5 h-3.5 text-orange-500 animate-pulse" />
          <span>FRONT-END & HARDWARE RESEARCH HUB</span>
        </div>

        <h1 className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight font-sans text-gray-900 dark:text-white leading-tight max-w-3xl mx-auto">
          极客前沿与硬件通信资讯
        </h1>

        <p className="text-xs sm:text-sm md:text-base text-gray-500 dark:text-gray-400 max-w-2xl mx-auto font-sans leading-relaxed">
          为您带来关于 5.5G、脑机触觉芯片、以及轻量级 Web 原生编译等全球顶尖技术的最新洞察与深度剖析。
        </p>
      </div>
    </section>
  );
}

/**
 * Shop Page Editorial Header
 */
export function ShopHeader() {
  return (
    <section className="bg-gradient-to-b from-rose-50/50 to-transparent dark:from-rose-950/10 dark:to-transparent py-10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 dark:bg-zinc-900 border border-rose-100 dark:border-zinc-850 text-rose-600 dark:text-rose-400 text-xs font-bold font-mono">
          <Sparkles className="w-3.5 h-3.5 animate-pulse text-amber-500" />
          <span>2026 SUMMER LUXURY FASHION FESTIVAL</span>
        </div>

        <h1 className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight font-sans text-gray-900 dark:text-white leading-tight max-w-3xl mx-auto">
          奢潮智选：极速空运尊享中心
        </h1>

        <p className="text-xs sm:text-sm md:text-base text-gray-500 dark:text-gray-400 max-w-2xl mx-auto font-sans leading-relaxed">
          限时 72 小时精选高档奢品限时特享低至 4.5 折。全场配备顺丰冷链、温控空运、以及全球保价保障。
        </p>
      </div>
    </section>
  );
}

/**
 * Videos Page Editorial Header
 */
export function VideosHeader() {
  return (
    <section className="bg-gradient-to-b from-indigo-50/50 to-transparent dark:from-indigo-950/20 dark:to-transparent py-10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 dark:bg-zinc-900 border border-indigo-100 dark:border-zinc-850 text-indigo-600 dark:text-indigo-400 text-xs font-bold font-mono">
          <Film className="w-3.5 h-3.5 text-indigo-500" />
          <span>8K STREAMING EDGE CONTENT DISTRIBUTOR</span>
        </div>

        <h1 className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight font-sans text-gray-900 dark:text-white leading-tight max-w-3xl mx-auto">
          极速流畅：8K高动态短视频库
        </h1>

        <p className="text-xs sm:text-sm md:text-base text-gray-500 dark:text-gray-400 max-w-2xl mx-auto font-sans leading-relaxed">
          基于分布式边缘对象存储节点，完全免去外网下载流出资费。支持高动态范围（HDR）色彩与零加载无感秒开。
        </p>
      </div>
    </section>
  );
}

/**
 * TV Page Editorial Header
 */
export function TvHeader() {
  return (
    <section className="bg-gradient-to-b from-indigo-50/50 to-transparent dark:from-indigo-950/20 dark:to-transparent py-10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 dark:bg-zinc-900 border border-indigo-100 dark:border-zinc-850 text-indigo-600 dark:text-indigo-400 text-xs font-bold font-mono">
          <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
          <span>REAL-TIME DIRECT SATELLITE BROADCAST NODE</span>
        </div>

        <h1 className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight font-sans text-gray-900 dark:text-white leading-tight max-w-3xl mx-auto">
          环球广播与户外卫星直播
        </h1>

        <p className="text-xs sm:text-sm md:text-base text-gray-500 dark:text-gray-400 max-w-2xl mx-auto font-sans leading-relaxed">
          直连国际广播星链下行网口，搭载毫秒级WebRTC解码矩阵，支持24小时不间断高码率纯净流媒体推送。
        </p>
      </div>
    </section>
  );
}

/**
 * Tools Page Editorial Header
 */
export function ToolsHeader() {
  return (
    <section className="bg-gradient-to-b from-indigo-50/50 to-transparent dark:from-indigo-950/20 dark:to-transparent py-10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 dark:bg-zinc-900 border border-indigo-100 dark:border-zinc-850 text-indigo-600 dark:text-indigo-400 text-xs font-bold font-mono">
          <Terminal className="w-3.5 h-3.5 text-indigo-500 animate-pulse" />
          <span>DEVELOPER WEB TOOLBOX & DIAGNOSTICS</span>
        </div>

        <h1 className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight font-sans text-gray-900 dark:text-white leading-tight max-w-3xl mx-auto">
          网络诊断与云端对象直链工具
        </h1>

        <p className="text-xs sm:text-sm md:text-base text-gray-500 dark:text-gray-400 max-w-2xl mx-auto font-sans leading-relaxed">
          专为开发者及系统管理员提供的一站式边缘连通性探测、CDN 链路测试、及存储网关直接指向直链地址的高速合成面板。
        </p>
      </div>
    </section>
  );
}

/**
 * Showcase Page Editorial Header
 */
export function ShowcaseHeader() {
  return (
    <section className="bg-gradient-to-b from-indigo-50/50 to-transparent dark:from-indigo-950/20 dark:to-transparent py-10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 dark:bg-zinc-900 border border-indigo-100 dark:border-zinc-850 text-indigo-600 dark:text-indigo-400 text-xs font-bold font-mono">
          <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
          <span>CREATOR COLLABORATIVE LABSPACE</span>
        </div>

        <h1 className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight font-sans text-gray-900 dark:text-white leading-tight max-w-3xl mx-auto">
          设计师个人创意工坊与技术展台
        </h1>

        <p className="text-xs sm:text-sm md:text-base text-gray-500 dark:text-gray-400 max-w-2xl mx-auto font-sans leading-relaxed">
          展示全景高画质摄影风光作品，搭配高可用边缘加速及高带宽静态资源加载的前沿探索。
        </p>
      </div>
    </section>
  );
}

/**
 * About Page Editorial Header
 */
export function AboutHeader() {
  return (
    <section className="bg-gradient-to-b from-indigo-50/50 to-transparent dark:from-indigo-950/20 dark:to-transparent py-10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 dark:bg-zinc-900 border border-indigo-100 dark:border-zinc-850 text-indigo-600 dark:text-indigo-400 text-xs font-bold font-mono">
          <Info className="w-3.5 h-3.5 text-indigo-500 animate-pulse" />
          <span>ARCHITECTURE SPECIFICATION & FAQ MANIFESTO</span>
        </div>

        <h1 className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight font-sans text-gray-900 dark:text-white leading-tight max-w-3xl mx-auto">
          关于我们：分布式流媒体底座架构
        </h1>

        <p className="text-xs sm:text-sm md:text-base text-gray-500 dark:text-gray-400 max-w-2xl mx-auto font-sans leading-relaxed">
          深入了解本站的高可用、高抗灾多媒体分发拓扑，以及如何在受到不可抗力网络抖动时进行优美的优雅降级。
        </p>
      </div>
    </section>
  );
}


/* ==========================================
   2. LICENSE & DISCLAIMER BANNERS (授权协议和免责声明)
   ========================================== */

/**
 * Creative Commons Academic Licensing Agreement Block
 */
export function AcademicLicenseBanner() {
  const handleDownloadAlert = () => {
    alert('原图打包下载序列已初始化，正在调配最近的边缘缓存节点分发，请耐心等待浏览器下载提示。');
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-emerald-50/50 dark:bg-emerald-950/10 rounded-2xl border border-emerald-100 dark:border-emerald-950/30 p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex gap-3.5 items-start">
          <div className="p-2 bg-emerald-600 rounded-xl text-white mt-0.5">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-emerald-800 dark:text-emerald-400 font-sans">
              免费非商业学术用途授权协议 (CC BY-NC 4.0)
            </h4>
            <p className="text-xs text-emerald-600 dark:text-emerald-500 mt-1 font-sans leading-relaxed">
              本站所有摄影画廊与学术档案作品均托管于高可用CDN加速节点，支持非商业用途（如学术研讨、个人演示、公益汇报）免费原图下载及引用。
            </p>
          </div>
        </div>
        
        <button 
          onClick={handleDownloadAlert}
          className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-md flex-shrink-0 cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          <span>打包下载 8K 专题原图合集 (2.4 GB)</span>
        </button>
      </div>
    </section>
  );
}

/**
 * Live Broadcast Ionosphere Signal Interruption Disclaimer Block
 */
export function TvBroadcastDisclaimer() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-amber-100 dark:border-amber-950/30 bg-amber-50/50 dark:bg-amber-950/10 p-4 text-xs flex gap-2.5 items-start text-amber-800 dark:text-amber-500">
        <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
        <p className="font-sans leading-relaxed">
          声明：本板块流媒体由测试卫星地面站直接中继下行。信号稳定性可能受到电离层风暴或高维度雷雨天气影响。若播放器出现卡顿、重置或断流，属于自然大气杂噪，将在电磁场恢复后自动重连。
        </p>
      </div>
    </section>
  );
}
