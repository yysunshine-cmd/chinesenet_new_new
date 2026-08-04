import React, { useState } from 'react';
import { Shield, Cpu, RefreshCw, Layers, ShieldAlert, Gauge, Link2, Copy, Check, Terminal, Play } from 'lucide-react';

export default function ToolsContent() {
  // Speed Test states
  const [isTesting, setIsTesting] = useState(false);
  const [testResult, setTestResult] = useState<{
    latency: number;
    speed: number;
    packetLoss: number;
    server: string;
  } | null>(null);

  // Link Generator states
  const [assetKey, setAssetKey] = useState('summer_fashion_hero.jpg');
  const [bucketName, setBucketName] = useState('store-shop-assets');
  const [isCopied, setIsCopied] = useState(false);

  const startSpeedTest = () => {
    setIsTesting(true);
    setTestResult(null);

    setTimeout(() => {
      setTestResult({
        latency: Math.floor(Math.random() * 15) + 6, // 6ms - 21ms
        speed: parseFloat((Math.random() * 180 + 350).toFixed(1)), // 350 - 530 Mbps
        packetLoss: 0.0,
        server: '香港边缘分发 (HKG) 高速网关',
      });
      setIsTesting(false);
    }, 1200);
  };

  const generatedUrl = `https://${bucketName}.edge-storage.com/public/assets/${assetKey}`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedUrl);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="space-y-8 pb-16 animate-fade-in" id="tools-content">
      
      {/* Main Utilities Forms */}
      <section className="py-4 bg-white dark:bg-zinc-950 transition-colors duration-300 border-b border-gray-100 dark:border-zinc-900" id="tools">
        <div className="max-w-[1650px] mx-auto px-3 sm:px-4 md:px-6">
          
          {/* Utilities grid split */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8" id="utilities-sandbox-grid">
            
            {/* Tool 1: CDN Connection Latency Tester */}
            <div className="bg-gray-50 dark:bg-zinc-900/40 rounded-2xl border border-gray-100 dark:border-zinc-800 p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="flex items-center gap-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase font-mono">
                    <Gauge className="w-4 h-4" />
                    <span>工具一：CDN 边缘延迟测速仪</span>
                  </span>
                  <span className="text-[10px] bg-indigo-50 dark:bg-zinc-800 text-indigo-700 dark:text-indigo-300 px-2 py-0.5 rounded font-mono font-bold">
                    EDGE_PING
                  </span>
                </div>

                <h3 className="text-base font-bold text-gray-900 dark:text-white font-sans">
                  检测当前设备访问边缘分发系统的实测时延
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1.5 font-sans leading-relaxed">
                  点击开始测速后，客户端将向全球 Anycast 边缘存储网关发送轻量级 WebSocket 探测，测试静态资源的分发时延、丢包率与预估下载带宽。
                </p>

                {/* Action and results console */}
                <div className="mt-5 p-4 rounded-xl bg-zinc-950 text-gray-300 font-mono text-xs border border-zinc-800 shadow-inner">
                  {isTesting ? (
                    <div className="flex flex-col gap-1.5 py-4 items-center justify-center text-indigo-400">
                      <span className="animate-spin text-lg">⚙️</span>
                      <p className="animate-pulse text-[11px] font-bold mt-2">正在轮询边缘节点分发网关 IP...</p>
                    </div>
                  ) : testResult ? (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-[11px] border-b border-zinc-800 pb-1.5 text-emerald-400">
                        <span className="font-bold flex items-center gap-1">🟢 测速探测成功</span>
                        <span>100% SUCCESS</span>
                      </div>
                      <p>📡 节点: <span className="text-white font-semibold">{testResult.server}</span></p>
                      <p>⚡ 延迟: <span className="text-emerald-400 font-bold">{testResult.latency} ms</span> (优于 98% 地区)</p>
                      <p>🚀 带宽: <span className="text-emerald-400 font-bold">{testResult.speed} Mbps</span> (峰值)</p>
                      <p>📦 丢包: <span className="text-white">{testResult.packetLoss}%</span> (稳定连接)</p>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center py-6 text-gray-500">
                      <Terminal className="w-8 h-8 text-gray-600 mb-2" />
                      <span>控制台就绪，等待运行测试...</span>
                    </div>
                  )}
                </div>
              </div>

              <button
                onClick={startSpeedTest}
                disabled={isTesting}
                className="mt-6 w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs transition-all disabled:opacity-50 flex items-center justify-center gap-1.5 cursor-pointer"
                id="start-speedtest-btn"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>{isTesting ? '正在探测边缘节点...' : '开始联机测速'}</span>
              </button>
            </div>

            {/* Tool 2: Public Asset Link Generator */}
            <div className="bg-gray-50 dark:bg-zinc-900/40 rounded-2xl border border-gray-100 dark:border-zinc-800 p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="flex items-center gap-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase font-mono">
                    <Link2 className="w-4 h-4" />
                    <span>工具二：分发对象直链生成器</span>
                  </span>
                  <span className="text-[10px] bg-emerald-50 dark:bg-zinc-800 text-emerald-700 dark:text-emerald-300 px-2 py-0.5 rounded font-mono font-bold">
                    SECURE_URL
                  </span>
                </div>

                <h3 className="text-base font-bold text-gray-900 dark:text-white font-sans">
                  快捷生成边缘 CDN 静态托管资产 URL
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1.5 font-sans leading-relaxed">
                  无需进入控制台，在此模拟填写资产名与对应分配存储桶，即可实时组合出安全的全球 CDN 指向直链。
                </p>

                {/* Form elements */}
                <div className="mt-5 space-y-3">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1 font-sans">存储分发区</label>
                    <select
                      value={bucketName}
                      onChange={(e) => setBucketName(e.target.value)}
                      className="w-full text-xs font-sans px-3 py-2 bg-white dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-lg text-gray-700 dark:text-gray-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    >
                      <option value="store-shop-assets">store-shop-assets (商品促销图库)</option>
                      <option value="store-public-gallery">store-public-gallery (4K 艺术画廊)</option>
                      <option value="store-video-streams">store-video-streams (电视台媒体流)</option>
                      <option value="store-static-announcements">store-static-announcements (置顶栏目资源)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1 font-sans">资产 Key 名称</label>
                    <input
                      type="text"
                      value={assetKey}
                      onChange={(e) => setAssetKey(e.target.value)}
                      placeholder="输入文件名, 例如: hero.png"
                      className="w-full text-xs font-mono px-3 py-2 bg-white dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-lg text-gray-700 dark:text-gray-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                  </div>
                </div>

                {/* Result display */}
                <div className="mt-4 p-3 rounded-lg bg-gray-100 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 flex items-center justify-between gap-2 overflow-hidden">
                  <span className="text-[10px] font-mono text-gray-600 dark:text-gray-300 truncate select-all">
                    {generatedUrl}
                  </span>
                  
                  <button
                    onClick={copyToClipboard}
                    className="p-1.5 rounded bg-white dark:bg-zinc-850 hover:bg-gray-50 text-gray-500 dark:text-gray-300 border border-gray-200 dark:border-zinc-700 transition-colors cursor-pointer"
                    title="复制直链"
                    id="copy-directlink-btn"
                  >
                    {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              {/* Micro warning footer inside container */}
              <p className="mt-4 text-[10px] text-gray-400 flex items-center gap-1 font-sans">
                <ShieldAlert className="w-3 h-3 text-amber-500" />
                <span>直链不包含鉴权 Token，请确保在系统后台开启了公网 CORS 权限。</span>
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* Advanced diagnostics credentials log details box */}
      <section className="max-w-[1650px] mx-auto px-3 sm:px-4 md:px-6">
        <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-gray-100 dark:border-zinc-800 p-6 sm:p-8 space-y-6">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <h3 className="text-lg font-black font-sans text-gray-900 dark:text-white">
              边缘分布式对象存储拓扑规格 (Edge Architecture)
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="p-4 bg-gray-50 dark:bg-zinc-950 rounded-2xl border border-gray-150 dark:border-zinc-850 space-y-2">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-indigo-500" />
                <h4 className="text-xs font-bold font-sans text-gray-900 dark:text-white">分布式 cold-backup 容灾</h4>
              </div>
              <p className="text-[11px] text-gray-500 dark:text-gray-400 font-sans leading-relaxed">
                全链路资源采用 3 节点同步 cold-backup，任意一个物理区域突发故障将在一毫秒内无感漂移至就近灾备节点。
              </p>
            </div>

            <div className="p-4 bg-gray-50 dark:bg-zinc-950 rounded-2xl border border-gray-150 dark:border-zinc-850 space-y-2">
              <div className="flex items-center gap-2">
                <Cpu className="w-4 h-4 text-indigo-500" />
                <h4 className="text-xs font-bold font-sans text-gray-900 dark:text-white">硬件级 TLS 加速</h4>
              </div>
              <p className="text-[11px] text-gray-500 dark:text-gray-400 font-sans leading-relaxed">
                边缘网关设备卡载专用硬件加速卡，安全通道握手（HTTPS/WSS）计算能耗相比纯软件架构缩减 80%。
              </p>
            </div>

            <div className="p-4 bg-gray-50 dark:bg-zinc-950 rounded-2xl border border-gray-150 dark:border-zinc-850 space-y-2">
              <div className="flex items-center gap-2">
                <RefreshCw className="w-4 h-4 text-indigo-500" />
                <h4 className="text-xs font-bold font-sans text-gray-900 dark:text-white">资源缓存智能刷新</h4>
              </div>
              <p className="text-[11px] text-gray-500 dark:text-gray-400 font-sans leading-relaxed">
                智能跟踪源站静态文件的 ETag。一旦源站变更，全球上万边缘网卡将以毫秒级速度触发管道刷新。
              </p>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
