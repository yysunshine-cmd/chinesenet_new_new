import React, { useState, useEffect, useRef } from 'react';
import { MEDIA_DATA } from '../../data';
import { Tv, Radio, Eye, Heart, MessageSquare, Send, Volume2, Sparkles, AlertCircle } from 'lucide-react';
import BlankBlock from '../../components/BlankBlock';
import { TvBroadcastDisclaimer } from '../../editorial/EditorialAssets';

interface TvPageProps {
  isCloudflareLoaded: boolean;
}

interface ChatMessage {
  id: string;
  user: string;
  text: string;
  time: string;
  isMe?: boolean;
}

export default function TvPage({ isCloudflareLoaded }: TvPageProps) {
  const channels = MEDIA_DATA.filter(item => item.type === 'tv' || item.type === 'live');
  const [selectedChannelId, setSelectedChannelId] = useState<string | null>(channels[0]?.id || null);
  const [chatInput, setChatInput] = useState('');
  
  // Simulated chat list
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    { id: '1', user: '北境观察员', text: '这个高动态卫星直降传输好快！', time: '12:00' },
    { id: '2', user: '设计小白', text: '画面色彩太纯净了，边缘节点好强。', time: '12:01' },
    { id: '3', user: '多媒体架构师', text: '是的，完全去除了中心节点的握手开销。', time: '12:02' },
  ]);

  const activeChannel = channels.find(c => c.id === selectedChannelId) || channels[0];
  const chatContainerRef = useRef<HTMLDivElement>(null);

  // Auto scroll chat list to bottom when new messages arrive
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTo({
        top: chatContainerRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [chatMessages]);

  // Periodic simulated live comments
  useEffect(() => {
    const pool = [
      '极低延时，音画同步完美！',
      '太棒了，正在用手机全屏观看。',
      '请问下一次直播是在什么时间？',
      '这画质有4K了吧，赞一个！',
      '支持站长，加油！',
      '卫星信号好平稳。'
    ];
    const users = ['极速玩家', '光影流客', '云端行者', '测试员_01', '代码诗人', '冰岛旅者'];

    const interval = setInterval(() => {
      const randomText = pool[Math.floor(Math.random() * pool.length)];
      const randomUser = users[Math.floor(Math.random() * users.length)];
      const now = new Date();
      const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      
      setChatMessages(prev => [
        ...prev,
        {
          id: Math.random().toString(),
          user: randomUser,
          text: randomText,
          time: timeStr
        }
      ]);
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    
    setChatMessages(prev => [
      ...prev,
      {
        id: Math.random().toString(),
        user: '我 (您)',
        text: chatInput,
        time: timeStr,
        isMe: true
      }
    ]);
    setChatInput('');
  };

  return (
    <div className="space-y-8 pb-16 animate-fade-in" id="tv-page">
      
      {/* Main Streaming Screen & Live Interaction Chat (Side-by-side Layout) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {isCloudflareLoaded && activeChannel ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            
            {/* Live stream player (8 cols) */}
            <div className="lg:col-span-8 bg-black rounded-3xl overflow-hidden border border-gray-150 dark:border-zinc-800 shadow-lg flex flex-col justify-between">
              
              {/* Player Top Meta */}
              <div className="p-4 bg-zinc-900/60 backdrop-blur-sm border-b border-zinc-800/80 flex items-center justify-between text-white">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse" />
                  <h3 className="text-xs sm:text-sm font-bold font-sans">
                    {activeChannel.title}
                  </h3>
                </div>
                <div className="flex items-center gap-3 text-xs text-gray-300 font-mono">
                  <span className="flex items-center gap-1"><Eye className="w-3.5 h-3.5 text-indigo-400" /> {activeChannel.viewers} 正在观看</span>
                </div>
              </div>

              {/* Player Stage */}
              <div className="relative aspect-video w-full bg-zinc-950 flex items-center justify-center">
                <img
                  src={activeChannel.imageUrl}
                  alt={activeChannel.title}
                  className="w-full h-full object-cover opacity-90"
                  referrerPolicy="no-referrer"
                />
                
                {/* Live stream blinking watermark */}
                <span className="absolute top-4 left-4 bg-rose-600/90 text-white font-mono text-[9px] font-black px-2 py-0.5 rounded shadow animate-pulse">
                  直播中 (LIVE CHANNEL)
                </span>

                <div className="absolute inset-0 bg-black/10 flex items-center justify-center">
                  <div className="flex flex-col items-center gap-2 text-white">
                    <span className="text-3xl font-bold animate-bounce text-emerald-500">📡</span>
                    <span className="text-[11px] font-mono tracking-widest uppercase bg-black/75 px-3 py-1 rounded-lg border border-zinc-800">
                      卫星下行直降信号畅通 (DECODE STATUS: OK)
                    </span>
                  </div>
                </div>
              </div>

              {/* Player Bottom Control Strip */}
              <div className="p-3 bg-zinc-900/60 border-t border-zinc-800/80 flex items-center justify-between text-zinc-300 text-xs font-mono">
                <div className="flex items-center gap-4">
                  <button className="text-emerald-400 font-bold hover:text-emerald-300 cursor-pointer">⏸ 暂停信号</button>
                  <span className="flex items-center gap-1"><Volume2 className="w-4 h-4 text-gray-400" /> 100%</span>
                </div>
                <div className="flex items-center gap-1.5 text-gray-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span>分发延迟: 145ms</span>
                </div>
              </div>

            </div>

            {/* Live Chat interaction box (4 cols) */}
            <div className="lg:col-span-4 bg-white dark:bg-zinc-900 rounded-3xl border border-gray-100 dark:border-zinc-800 shadow-sm flex flex-col h-[400px] sm:h-[450px] lg:h-[480px] xl:h-[520px] overflow-hidden">
              <div className="p-4 border-b border-gray-50 dark:border-zinc-850 bg-gray-50/50 dark:bg-zinc-900/50 flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <h4 className="text-xs sm:text-sm font-bold font-sans text-gray-900 dark:text-white">
                  实时视听弹幕室
                </h4>
              </div>

              {/* Chat Feed */}
              <div ref={chatContainerRef} className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-thin">
                {chatMessages.map(msg => (
                  <div key={msg.id} className="text-xs space-y-0.5">
                    <div className="flex items-center justify-between">
                      <span className={`font-bold font-sans ${msg.isMe ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-500 dark:text-gray-400'}`}>
                        {msg.user}
                      </span>
                      <span className="text-[9px] text-gray-300 font-mono">{msg.time}</span>
                    </div>
                    <p className="bg-gray-50 dark:bg-zinc-850 p-2 rounded-xl text-gray-700 dark:text-gray-300 font-sans leading-relaxed break-all">
                      {msg.text}
                    </p>
                  </div>
                ))}
              </div>

              {/* Chat Send Form */}
              <form onSubmit={handleSendChat} className="p-3 border-t border-gray-50 dark:border-zinc-850 flex gap-2">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="说点什么参与弹幕..."
                  className="flex-1 px-3 py-2 rounded-xl border border-gray-100 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 text-xs font-sans text-gray-800 dark:text-white focus:outline-none focus:border-indigo-500"
                />
                <button
                  type="submit"
                  className="p-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white transition-all cursor-pointer shadow-sm flex items-center justify-center"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>

            </div>

          </div>
        ) : (
          <BlankBlock heightClass="h-80" label="暂无卫星电视频道流数据" />
        )}
      </section>

      {/* Switch Channels lists */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 mb-4">
          <Tv className="w-5 h-5 text-indigo-600/90 dark:text-indigo-400" />
          <h3 className="text-base sm:text-lg font-bold font-sans text-gray-900 dark:text-white">
            换台视讯频道切换
          </h3>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {channels.map(ch => {
            const isSelected = ch.id === selectedChannelId;
            return (
              <button
                key={ch.id}
                onClick={() => setSelectedChannelId(ch.id)}
                className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-indigo-50 dark:bg-zinc-850 border-indigo-600 dark:border-indigo-400 text-indigo-600 dark:text-white scale-[1.02] shadow-sm'
                    : 'bg-white dark:bg-zinc-900 border-gray-150 dark:border-zinc-800 text-gray-700 dark:text-gray-300 hover:border-indigo-400'
                }`}
              >
                <div className="flex items-center gap-1.5 text-[9px] uppercase font-mono mb-1 text-gray-400">
                  <Radio className="w-3 h-3 text-rose-500" />
                  <span>{ch.type === 'tv' ? '卫星频道' : '直击直播'}</span>
                </div>
                <h4 className="text-xs font-bold font-sans truncate">
                  {ch.title}
                </h4>
              </button>
            );
          })}
        </div>
      </section>

      {/* Disclaimer safety block */}
      <TvBroadcastDisclaimer />

    </div>
  );
}
