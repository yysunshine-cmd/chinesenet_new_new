import React from 'react';
import { Server, Zap, Shield, HelpCircle as HelpIcon, Network, Globe, BookOpen, Layers } from 'lucide-react';

export default function AboutContent() {
  const specs = [
    {
      icon: <Server className="w-5 h-5 text-indigo-500" />,
      title: '分布式边缘对象存储',
      description: '所有静态图片、4K 原图、短视频及流媒体文件均存放在亚太各高速分布式边缘数据中心。'
    },
    {
      icon: <Zap className="w-5 h-5 text-indigo-500" />,
      title: '免流出分发资费 (Zero Egress)',
      description: '相比传统对象存储，本架构不收取任何外网流出流量费用，极大削减服务器运行与分发成本。'
    },
    {
      icon: <Shield className="w-5 h-5 text-indigo-500" />,
      title: '高容灾空白板块设计',
      description: '当网络异常或 CDN 受到波动导致无法拉取图像数据时，前端自动阻断报错并退化至无缝空白展示版块。'
    }
  ];

  return (
    <div className="space-y-8 pb-16 animate-fade-in" id="about-content">
      
      {/* Main Core About Section Content */}
      <section className="py-4 bg-white dark:bg-zinc-950 transition-colors duration-300 border-b border-gray-100 dark:border-zinc-900" id="about">
        <div className="max-w-[1650px] mx-auto px-3 sm:px-4 md:px-6">
          
          {/* Content split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center" id="about-split-layout">
            
            {/* Specs List (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white font-sans">
                为什么选择分布式边缘存储作为前后端分离的数据底座？
              </h3>
              
              <div className="space-y-4">
                {specs.map((spec, index) => (
                  <div 
                    key={index}
                    className="p-4 rounded-xl border border-gray-100 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-900/30 flex gap-4 items-start"
                  >
                    <div className="p-2 rounded-lg bg-white dark:bg-zinc-800 shadow-sm border border-gray-100 dark:border-zinc-700">
                      {spec.icon}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-gray-800 dark:text-gray-200 font-sans leading-snug">
                        {spec.title}
                      </h4>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 font-sans leading-relaxed">
                        {spec.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Info Card FAQ (5 cols) */}
            <div className="lg:col-span-5 bg-gradient-to-br from-indigo-900 to-indigo-950 text-white rounded-2xl p-6 sm:p-8 shadow-xl relative overflow-hidden border border-indigo-950">
              {/* Background absolute decor */}
              <div className="absolute -top-12 -right-12 w-40 h-40 bg-indigo-500/10 rounded-full blur-2xl" />
              
              <div className="relative z-10">
                <div className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur-sm border border-white/10 flex items-center justify-center mb-4">
                  <HelpIcon className="w-5 h-5 text-indigo-300" />
                </div>

                <h4 className="text-base font-bold font-sans">常见疑问解答 (FAQ)</h4>
                
                <div className="mt-4 space-y-4 text-xs">
                  <div>
                    <p className="font-bold text-indigo-200">Q: 为什么没获取到数据时只显示“空白板块”？</p>
                    <p className="text-gray-300 mt-1 font-sans leading-relaxed">
                      A: 传统的“破图”或裂开的缩略图图标极度影响网站美观。采用模块化空白板块退化方案，可以在云端服务器出现秒级抖动、密钥失效 or 丢包时，依旧维持原本界面的整洁度。
                    </p>
                  </div>

                  <div className="pt-3 border-t border-white/10">
                    <p className="font-bold text-indigo-200">Q: 本地用户直连获取媒体资源有限速吗？</p>
                    <p className="text-gray-300 mt-1 font-sans leading-relaxed">
                      A: 本站绑定了全球分布式内容分发网络（CDN），骨干网络在全球拥有数百个高速边缘节点，数据会从距离您设备最近的边缘缓存节点进行直发，完全免去限速烦恼。
                    </p>
                  </div>
                </div>

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Extended technical stats details for robust look */}
      <section className="max-w-[1650px] mx-auto px-3 sm:px-4 md:px-6">
        <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-gray-100 dark:border-zinc-800 p-6 sm:p-8 space-y-6">
          <div className="flex items-center gap-2">
            <Network className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <h3 className="text-lg font-black font-sans text-gray-900 dark:text-white">
              分布式内容网络 (CDN) 可视化负载指标
            </h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            
            <div className="p-4 bg-gray-50 dark:bg-zinc-950 rounded-2xl border border-gray-150 dark:border-zinc-850">
              <span className="block text-xl sm:text-2xl font-black font-mono text-indigo-600 dark:text-indigo-400">99.99%</span>
              <span className="block text-[11px] text-gray-400 dark:text-gray-500 mt-1 uppercase font-mono">边缘高可用性 Sla</span>
            </div>

            <div className="p-4 bg-gray-50 dark:bg-zinc-950 rounded-2xl border border-gray-150 dark:border-zinc-850">
              <span className="block text-xl sm:text-2xl font-black font-mono text-emerald-500">12 ms</span>
              <span className="block text-[11px] text-gray-400 dark:text-gray-500 mt-1 uppercase font-mono">平均亚太请求时延</span>
            </div>

            <div className="p-4 bg-gray-50 dark:bg-zinc-950 rounded-2xl border border-gray-150 dark:border-zinc-850">
              <span className="block text-xl sm:text-2xl font-black font-mono text-indigo-600 dark:text-indigo-400">0 GB</span>
              <span className="block text-[11px] text-gray-400 dark:text-gray-500 mt-1 uppercase font-mono">外网流出流量开销</span>
            </div>

            <div className="p-4 bg-gray-50 dark:bg-zinc-950 rounded-2xl border border-gray-150 dark:border-zinc-850">
              <span className="block text-xl sm:text-2xl font-black font-mono text-amber-500">120 TB+</span>
              <span className="block text-[11px] text-gray-400 dark:text-gray-500 mt-1 uppercase font-mono">全球总内容缓存池</span>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}

// ==========================================
// Packed About Page Sections for Future Use
// ==========================================

export function PackedAboutHeader() {
  return (
    <div className="text-center space-y-4 max-w-3xl mx-auto" id="about-header-section">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900/50 text-indigo-600 dark:text-indigo-400 text-xs font-black uppercase tracking-wider font-mono">
        <Globe className="w-3.5 h-3.5" />
        <span>About Our Platform / 关于我们</span>
      </div>
      
      <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-gray-900 dark:text-white font-sans leading-none" id="about-title-large">
        关于页面显示
      </h1>
      
      <p className="text-xl sm:text-2xl font-black text-indigo-600 dark:text-indigo-400 font-sans tracking-wide" id="about-website-name">
        网站名称
      </p>
      
      <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400 font-medium font-sans leading-relaxed max-w-2xl mx-auto">
        汇聚前沿互联网分布式技术、高保真音视频分发系统以及专业科学演算模型，构建无缝高效的数字化内容交互矩阵。
      </p>
    </div>
  );
}

export function PackedAboutBanner() {
  return (
    <div className="relative rounded-3xl overflow-hidden shadow-xl border border-gray-150 dark:border-zinc-800 bg-zinc-950 aspect-[21/9] max-h-[500px]" id="about-image-banner">
      <img 
        src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1600&auto=format&fit=crop" 
        alt="网站架构与全球分发网络" 
        className="w-full h-full object-cover opacity-85 hover:scale-[1.01] transition-transform duration-700 ease-out"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
      <div className="absolute bottom-6 left-6 right-6 sm:bottom-10 sm:left-10 sm:right-10 text-left">
        <span className="text-[10px] sm:text-xs font-bold font-mono tracking-widest text-indigo-300 uppercase bg-indigo-500/10 px-2.5 py-1 rounded-md border border-indigo-500/20 backdrop-blur-md">
          GLOBAL CONTENT DELIVERY NETWORK
        </span>
        <h2 className="text-lg sm:text-2xl md:text-3xl font-black text-white mt-2.5 font-sans tracking-tight">
          构建高速、稳定、多节点覆盖的内容直达网
        </h2>
      </div>
    </div>
  );
}

export function PackedAboutIntroGrid() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch" id="about-introduction-grid">
      <div className="lg:col-span-7 bg-gray-50 dark:bg-zinc-900/30 border border-gray-100 dark:border-zinc-850 p-6 sm:p-8 rounded-3xl flex flex-col justify-between space-y-6" id="about-intro-left">
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
            <BookOpen className="w-5 h-5" />
            <span className="text-xs sm:text-sm font-black uppercase tracking-wider font-mono">Platform Introduction / 网站介绍</span>
          </div>
          
          <h3 className="text-xl sm:text-2xl font-black text-gray-900 dark:text-white leading-snug">
            让优质多媒体与智能科学工具，在指尖触手可及
          </h3>
          
          <div className="text-sm text-gray-600 dark:text-zinc-300 font-sans leading-relaxed space-y-4 font-medium">
            <p>
              欢迎来到 <strong>网站名称</strong>。我们致力于打造一个兼具视觉冲击力与深度实用功能的多维度综合平台。
              本站摒弃繁冗的多重跳转，采用尖端的<strong>单页路由与高速静态网关</strong>架构，确保所有多媒体信息与功能模块一触即达。
            </p>
            <p>
              在这里，我们不仅为您精选并呈现由顶尖摄影师创作的高保真视觉风光、提供多路高清直播与电视台轮播服务，更将深奥的物理力学、生理代偿以及农作物种植模型，转化为简单直观的在线智能求解器。
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-200/60 dark:border-zinc-800">
          <div>
            <span className="block text-xl sm:text-2xl font-black font-mono text-indigo-600 dark:text-indigo-400">10+</span>
            <span className="block text-[11px] text-gray-400 font-bold mt-1">独立多媒体版块</span>
          </div>
          <div>
            <span className="block text-xl sm:text-2xl font-black font-mono text-indigo-600 dark:text-indigo-400">3 大</span>
            <span className="block text-[11px] text-gray-400 font-bold mt-1">专业演算系统</span>
          </div>
          <div>
            <span className="block text-xl sm:text-2xl font-black font-mono text-indigo-600 dark:text-indigo-400">100%</span>
            <span className="block text-[11px] text-gray-400 font-bold mt-1">纯净无损加载</span>
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 bg-white dark:bg-zinc-900 border border-gray-150 dark:border-zinc-800 p-6 sm:p-8 rounded-3xl flex flex-col justify-center space-y-6" id="about-intro-right">
        <h4 className="text-sm font-black text-gray-500 uppercase tracking-wider font-mono">核心特色 & 运行基石</h4>
        
        <div className="space-y-4">
          <div className="flex gap-4 items-start">
            <div className="p-2 rounded-xl bg-indigo-50 dark:bg-zinc-800 text-indigo-600 dark:text-indigo-400 border border-indigo-100 dark:border-zinc-700/50 flex-shrink-0">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h5 className="text-sm font-bold text-gray-900 dark:text-white">高阶一键式诊断求解</h5>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 font-sans leading-relaxed">
                集车辆力学、机体健康、农业生境等一站式专业量化计算模型，解决科学运算高壁垒痛点。
              </p>
            </div>
          </div>

          <div className="flex gap-4 items-start">
            <div className="p-2 rounded-xl bg-indigo-50 dark:bg-zinc-800 text-indigo-600 dark:text-indigo-400 border border-indigo-100 dark:border-zinc-700/50 flex-shrink-0">
              <Server className="w-5 h-5" />
            </div>
            <div>
              <h5 className="text-sm font-bold text-gray-900 dark:text-white">免资费边缘直连分发</h5>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 font-sans leading-relaxed">
                完美融汇 Zero Egress 零带宽资费方案，让极速4K画廊和影视点播摆脱成本羁绊。
              </p>
            </div>
          </div>

          <div className="flex gap-4 items-start">
            <div className="p-2 rounded-xl bg-indigo-50 dark:bg-zinc-800 text-indigo-600 dark:text-indigo-400 border border-indigo-100 dark:border-zinc-700/50 flex-shrink-0">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h5 className="text-sm font-bold text-gray-900 dark:text-white">前置无缝容灾降级</h5>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 font-sans leading-relaxed">
                多路CDN或存储接口出现瞬时丢包时，自动触发视觉优美的无缝空白板块，确保UI整体和谐。
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

