import React, { useState, useEffect } from 'react';
import { 
  Newspaper, 
  Search, 
  Clock, 
  MessageSquare, 
  ThumbsUp, 
  ArrowLeft, 
  User, 
  UserCheck, 
  UserX, 
  Settings, 
  Hash, 
  Send, 
  Flame, 
  Sparkles 
} from 'lucide-react';
import { 
  DetailedNewsItem, 
  NewsComment, 
  getLocalNewsList, 
  saveLocalNewsList 
} from './newsData';

interface NewsPageProps {
  isCloudflareLoaded: boolean;
}

export default function NewsPage({ isCloudflareLoaded }: NewsPageProps) {
  // 1. Data & Persistence State
  const [newsList, setNewsList] = useState<DetailedNewsItem[]>([]);
  const [selectedNewsId, setSelectedNewsId] = useState<string | null>(null);
  
  // 2. Search & Category Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'全部' | '科技' | '商业' | '国际' | '时政' | '民生' | '文艺'>('全部');
  const [directIdInput, setDirectIdInput] = useState('');
  const [directIdError, setDirectIdError] = useState('');

  // 3. User interaction States (Followed publishers)
  const [followedPublishers, setFollowedPublishers] = useState<string[]>([]);
  // Liked news items
  const [likedNewsIds, setLikedNewsIds] = useState<string[]>([]);

  // 4. Form inputs for new comment
  const [commentName, setCommentName] = useState('');
  const [commentText, setCommentText] = useState('');
  const [commentIsUser, setCommentIsUser] = useState(true); // true = has avatar, false = blank avatar

  // Load initial data
  useEffect(() => {
    const list = getLocalNewsList();
    setNewsList(list);

    // Load liked news & followed publishers from localStorage
    const savedFollows = localStorage.getItem('followed_publishers');
    if (savedFollows) {
      try { setFollowedPublishers(JSON.parse(savedFollows)); } catch (e) {}
    }
    const savedLikes = localStorage.getItem('liked_news_ids');
    if (savedLikes) {
      try { setLikedNewsIds(JSON.parse(savedLikes)); } catch (e) {}
    }
  }, []);

  // Update localStorage when lists change
  const handleUpdateNewsList = (newList: DetailedNewsItem[]) => {
    setNewsList(newList);
    saveLocalNewsList(newList);
  };

  const handleFollowPublisher = (publisherName: string) => {
    let newFollowed: string[];
    const isCurrentlyFollowing = followedPublishers.includes(publisherName);
    
    if (isCurrentlyFollowing) {
      newFollowed = followedPublishers.filter(p => p !== publisherName);
    } else {
      newFollowed = [...followedPublishers, publisherName];
    }
    
    setFollowedPublishers(newFollowed);
    localStorage.setItem('followed_publishers', JSON.stringify(newFollowed));

    // Also update publisher followers in the master list
    const updated = newsList.map(item => {
      if (item.publisher.name === publisherName) {
        return {
          ...item,
          publisher: {
            ...item.publisher,
            followers: item.publisher.followers + (isCurrentlyFollowing ? -1 : 1)
          }
        };
      }
      return item;
    });
    handleUpdateNewsList(updated);
  };

  const handleLikeNews = (newsId: string) => {
    if (likedNewsIds.includes(newsId)) return; // Only allow one like per session/item for purity

    const newLikes = [...likedNewsIds, newsId];
    setLikedNewsIds(newLikes);
    localStorage.setItem('liked_news_ids', JSON.stringify(newLikes));

    const updated = newsList.map(item => {
      if (item.id === newsId) {
        return {
          ...item,
          likes: item.likes + 1,
          publisher: {
            ...item.publisher,
            totalLikes: item.publisher.totalLikes + 1
          }
        };
      }
      return item;
    });
    handleUpdateNewsList(updated);
  };

  const togglePublisherVisibility = (newsId: string) => {
    const updated = newsList.map(item => {
      if (item.id === newsId) {
        return {
          ...item,
          publisher: {
            ...item.publisher,
            showPublisher: !item.publisher.showPublisher
          }
        };
      }
      return item;
    });
    handleUpdateNewsList(updated);
  };

  const handleAddComment = (e: React.FormEvent, newsId: string) => {
    e.preventDefault();
    if (!commentName.trim() || !commentText.trim()) return;

    // Default avatars list for registered users
    const userAvatars = [
      '/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
      '/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
      '/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop',
      '/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop'
    ];

    const randomAvatar = commentIsUser 
      ? userAvatars[Math.floor(Math.random() * userAvatars.length)] 
      : undefined;

    const newComment: NewsComment = {
      id: Date.now().toString(),
      name: commentName.trim(),
      avatarUrl: randomAvatar,
      text: commentText.trim(),
      isUser: commentIsUser,
      time: '刚刚'
    };

    const updated = newsList.map(item => {
      if (item.id === newsId) {
        return {
          ...item,
          comments: [newComment, ...item.comments]
        };
      }
      return item;
    });

    handleUpdateNewsList(updated);
    setCommentName('');
    setCommentText('');
  };

  // Direct ID Navigator Handler
  const handleDirectIdSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const targetId = directIdInput.trim();
    if (!targetId) return;

    const exists = newsList.some(item => item.id === targetId);
    if (exists) {
      setSelectedNewsId(targetId);
      setDirectIdInput('');
      setDirectIdError('');
    } else {
      setDirectIdError(`未找到编号为 "${targetId}" 的新闻。请尝试输入 1001 - 1006`);
      setTimeout(() => setDirectIdError(''), 4000);
    }
  };

  // Active Selected News Item
  const activeNews = newsList.find(item => item.id === selectedNewsId);

  // Filtered news based on Category and Search Query
  const filteredNews = newsList.filter(item => {
    const matchesCategory = selectedCategory === '全部' || item.category === selectedCategory;
    const matchesSearch = searchQuery.trim() === '' || 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.id.includes(searchQuery);
    return matchesCategory && matchesSearch;
  });

  // Latest News (最新时讯) list (Top 3 ordered newest)
  const latestNewsItems = [...newsList]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3);

  // Featured News (精选文章)
  const featuredNewsItems = filteredNews.filter(item => item.isFeatured);
  // Standard News (普通文章)
  const otherNewsItems = filteredNews.filter(item => !item.isFeatured);

  return (
    <div className="space-y-8 pb-20 animate-fade-in text-gray-800 dark:text-zinc-200" id="news-page">
      
      {/* Conditionally render Detail View or Main News Page */}
      {selectedNewsId && activeNews ? (
        /* ==================== 2. 新闻内容页面 ==================== */
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 py-6">
          
          {/* Back Navigation Bar & Publisher Settings Panel */}
          <div className="flex flex-col sm:flex-row gap-4 sm:items-center justify-between bg-gray-50 dark:bg-zinc-900 p-4 rounded-2xl border border-gray-100 dark:border-zinc-800 shadow-xs">
            <button
              onClick={() => {
                setSelectedNewsId(null);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-2 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>返回新闻中心</span>
            </button>

            {/* Publisher Configuration Switch ("发布者可设置是否显示") */}
            <div className="flex items-center gap-2 bg-white dark:bg-zinc-850 px-3 py-1.5 rounded-xl shadow-xs border border-gray-100 dark:border-zinc-750">
              <Settings className="w-3.5 h-3.5 text-gray-400 animate-spin-slow" />
              <span className="text-[11px] font-bold text-gray-500 dark:text-zinc-400">
                发布者设置：
              </span>
              <button
                onClick={() => togglePublisherVisibility(activeNews.id)}
                className={`px-2.5 py-1 rounded text-[10px] font-black transition-all cursor-pointer ${
                  activeNews.publisher.showPublisher 
                    ? 'bg-emerald-500 text-white' 
                    : 'bg-rose-500 text-white'
                }`}
              >
                {activeNews.publisher.showPublisher ? '显示发布者信息' : '不显示发布者'}
              </button>
            </div>
          </div>

          {/* Core Article Area */}
          <div className="bg-white dark:bg-zinc-900 border border-gray-150 dark:border-zinc-800 rounded-3xl overflow-hidden shadow-sm">
            
            {/* Publisher Profile (显示/隐藏，隐藏时直接从标题开始) */}
            {activeNews.publisher.showPublisher ? (
              <div className="p-6 bg-gradient-to-r from-gray-50 to-indigo-50/10 dark:from-zinc-900 dark:to-zinc-850/50 border-b border-gray-150 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-indigo-500 shrink-0">
                    <img 
                      src={activeNews.publisher.avatarUrl} 
                      alt={activeNews.publisher.name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <h4 className="text-sm font-black text-gray-900 dark:text-white flex items-center gap-1.5">
                      {activeNews.publisher.name}
                      <span className="text-[9px] font-mono font-black bg-indigo-100 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-400 px-1.5 py-0.5 rounded">
                        认证发布商
                      </span>
                    </h4>
                    <div className="flex items-center gap-3 text-[10px] text-gray-400 mt-1 font-mono">
                      <span>累计点赞: <strong className="text-gray-700 dark:text-zinc-300">{activeNews.publisher.totalLikes.toLocaleString()}</strong></span>
                      <span>•</span>
                      <span>关注数: <strong className="text-gray-700 dark:text-zinc-300">{activeNews.publisher.followers.toLocaleString()}</strong></span>
                    </div>
                  </div>
                </div>

                {/* Follow Button */}
                <button
                  onClick={() => handleFollowPublisher(activeNews.publisher.name)}
                  className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-xs ${
                    followedPublishers.includes(activeNews.publisher.name)
                      ? 'bg-gray-100 dark:bg-zinc-800 text-gray-500'
                      : 'bg-indigo-600 hover:bg-indigo-500 text-white'
                  }`}
                >
                  {followedPublishers.includes(activeNews.publisher.name) ? (
                    <>
                      <UserCheck className="w-3.5 h-3.5" />
                      <span>已关注</span>
                    </>
                  ) : (
                    <>
                      <User className="w-3.5 h-3.5" />
                      <span>关注媒体</span>
                    </>
                  )}
                </button>
              </div>
            ) : null}

            {/* News content (Starts immediately from Title when publisher is hidden) */}
            <div className="p-6 sm:p-8 space-y-6">
              
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-[10px] font-black tracking-wider uppercase font-mono px-2 py-0.5 rounded bg-indigo-600 text-white">
                    {activeNews.category}板块
                  </span>
                  <span className="text-xs font-mono text-gray-400">
                    文章编号: #{activeNews.id}
                  </span>
                </div>
                
                <h1 className="text-xl sm:text-2xl md:text-3xl font-black font-sans text-gray-900 dark:text-white leading-tight">
                  {activeNews.title}
                </h1>
              </div>

              {/* Cover Image */}
              <div className="rounded-2xl overflow-hidden aspect-video relative max-h-96 w-full bg-zinc-950 shadow-inner">
                <img 
                  src={activeNews.imageUrl} 
                  alt={activeNews.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Article Paragraphs */}
              <div className="text-sm sm:text-base text-gray-600 dark:text-gray-300 font-sans leading-relaxed space-y-4">
                {activeNews.content.map((p, index) => (
                  <p key={index} className="indent-0 sm:indent-8 font-light">
                    {p}
                  </p>
                ))}
              </div>

              {/* Bottom Metadata & Interactive Upvote Like */}
              <div className="pt-6 border-t border-gray-150 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-1.5 text-xs text-gray-400 font-mono">
                  <Clock className="w-4 h-4 text-gray-400" />
                  <span>发布时间: {activeNews.date}</span>
                </div>

                {/* Like Button */}
                <button
                  onClick={() => handleLikeNews(activeNews.id)}
                  disabled={likedNewsIds.includes(activeNews.id)}
                  className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs border ${
                    likedNewsIds.includes(activeNews.id)
                      ? 'bg-indigo-50/50 dark:bg-indigo-950/20 text-indigo-500 border-indigo-100/30 dark:border-indigo-950/30'
                      : 'bg-white hover:bg-gray-50 dark:bg-zinc-800 dark:hover:bg-zinc-750 text-gray-700 dark:text-zinc-200 border-gray-150 dark:border-zinc-700'
                  }`}
                >
                  <ThumbsUp className={`w-4 h-4 ${likedNewsIds.includes(activeNews.id) ? 'fill-current animate-bounce' : ''}`} />
                  <span>
                    {likedNewsIds.includes(activeNews.id) ? '已赞过' : '推荐点赞'} ({activeNews.likes})
                  </span>
                </button>
              </div>

            </div>
          </div>

          {/* Comments Section (评论) */}
          <div className="bg-white dark:bg-zinc-900 border border-gray-150 dark:border-zinc-800 rounded-3xl p-6 sm:p-8 space-y-8">
            <div className="flex items-center gap-2 border-b border-gray-100 dark:border-zinc-800 pb-4">
              <MessageSquare className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              <h3 className="text-base sm:text-lg font-black text-gray-900 dark:text-white">
                深度时事评论 ({activeNews.comments.length})
              </h3>
            </div>

            {/* List comments */}
            <div className="space-y-6">
              {activeNews.comments.length > 0 ? (
                activeNews.comments.map((comment) => (
                  <div key={comment.id} className="flex gap-4 items-start group">
                    {/* Avatar: if not a user, show a blank/default gray avatar. Otherwise, show image. */}
                    <div className="w-10 h-10 rounded-full shrink-0 overflow-hidden bg-gray-100 dark:bg-zinc-800 border border-gray-150 dark:border-zinc-750 flex items-center justify-center">
                      {comment.isUser && comment.avatarUrl ? (
                        <img 
                          src={comment.avatarUrl} 
                          alt={comment.name}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        // Blank silhouette placeholder for guests
                        <div className="w-full h-full flex items-center justify-center bg-gray-100 dark:bg-zinc-800 text-gray-400">
                          <User className="w-5 h-5" />
                        </div>
                      )}
                    </div>

                    <div className="flex-1 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-gray-900 dark:text-zinc-200 flex items-center gap-1.5">
                          {comment.name}
                          {comment.isUser ? (
                            <span className="text-[8px] px-1 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 font-mono rounded">
                              实名
                            </span>
                          ) : (
                            <span className="text-[8px] px-1 bg-gray-100 dark:bg-zinc-800 text-gray-500 font-mono rounded">
                              游客
                            </span>
                          )}
                        </span>
                        <span className="text-[10px] text-gray-400 font-mono">{comment.time}</span>
                      </div>
                      <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed font-sans">
                        {comment.text}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-center py-6 text-xs text-gray-400 font-sans">暂无评论，快来发表第一条见解吧！</p>
              )}
            </div>

            {/* Create Comment Form */}
            <form onSubmit={(e) => handleAddComment(e, activeNews.id)} className="bg-gray-50 dark:bg-zinc-850 p-4 sm:p-5 rounded-2xl border border-gray-100 dark:border-zinc-750 space-y-4">
              <h4 className="text-xs sm:text-sm font-black text-gray-900 dark:text-white">
                发表您的真知灼见
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-bold text-gray-400 dark:text-zinc-500 uppercase block mb-1 font-mono">
                    评论人昵称
                  </label>
                  <input 
                    type="text" 
                    value={commentName}
                    onChange={(e) => setCommentName(e.target.value)}
                    placeholder="请输入昵称..."
                    className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-gray-800 dark:text-zinc-100"
                    required
                  />
                </div>

                {/* Switch for Real-Name Registered User vs Guest (determines avatar visibility) */}
                <div>
                  <label className="text-[10px] font-bold text-gray-400 dark:text-zinc-500 uppercase block mb-1 font-mono">
                    发表身份
                  </label>
                  <div className="flex items-center gap-2 h-9">
                    <button
                      type="button"
                      onClick={() => setCommentIsUser(true)}
                      className={`flex-1 py-1 px-3 text-[11px] font-bold rounded-lg border transition-all cursor-pointer ${
                        commentIsUser 
                          ? 'bg-indigo-600 text-white border-transparent' 
                          : 'bg-white dark:bg-zinc-900 text-gray-500 dark:text-zinc-400 border-gray-200 dark:border-zinc-700'
                      }`}
                    >
                      实名用户 (有头像)
                    </button>
                    <button
                      type="button"
                      onClick={() => setCommentIsUser(false)}
                      className={`flex-1 py-1 px-3 text-[11px] font-bold rounded-lg border transition-all cursor-pointer ${
                        !commentIsUser 
                          ? 'bg-amber-600 text-white border-transparent' 
                          : 'bg-white dark:bg-zinc-900 text-gray-500 dark:text-zinc-400 border-gray-200 dark:border-zinc-700'
                      }`}
                    >
                      游客身份 (空白头像)
                    </button>
                  </div>
                </div>
              </div>

              <div>
                <label className="text-[10px] font-bold text-gray-400 dark:text-zinc-500 uppercase block mb-1 font-mono">
                  评论内容
                </label>
                <textarea 
                  rows={3}
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="畅所欲言，理性思考..."
                  className="w-full p-3 text-xs sm:text-sm rounded-xl border border-gray-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-gray-800 dark:text-zinc-100"
                  required
                />
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl transition-all cursor-pointer shadow-sm flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>提交评论</span>
                </button>
              </div>
            </form>
          </div>

        </div>
      ) : (
        /* ==================== 1. 新闻主页面 ==================== */
        <div className="max-w-[1650px] mx-auto px-3 sm:px-4 md:px-6 space-y-4 pt-1" id="news-main-container">
          
          {/* Search Box at the very top, minimal gap to navigation bar */}
          <div className="relative mt-1">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜索新闻标题、内容摘要，或者输入新闻ID..."
              className="w-full px-4 py-3 pl-11 pr-24 rounded-2xl bg-white dark:bg-zinc-900 border border-gray-150 dark:border-zinc-800 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/25 text-gray-800 dark:text-zinc-100 shadow-xs"
            />
            <Search className="absolute left-4 top-3.5 w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-20 top-2.5 px-2 py-1 text-[10px] bg-gray-100 hover:bg-gray-200 dark:bg-zinc-800 text-gray-400 rounded font-black cursor-pointer"
              >
                清空
              </button>
            )}
            
            <div className="absolute right-3 top-2.5 bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 font-bold text-[10px] px-2.5 py-1.5 rounded-lg font-sans">
              已匹配: {filteredNews.length} 篇
            </div>
          </div>

          {/* Grid section with Category controls, Ad area, and Latest News panel */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
            
            {/* Left Column (8 cols): Large Categories & Shopping Ad */}
            <div className="lg:col-span-8 space-y-4">
              
              {/* Category buttons - enlarged font, no waste headers */}
              <div className="flex flex-wrap gap-2 py-1 overflow-x-auto whitespace-nowrap scrollbar-none">
                {(['全部', '科技', '商业', '国际', '时政', '民生', '文艺'] as const).map((cat) => {
                  const isActive = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-5 py-2.5 rounded-xl text-sm sm:text-base md:text-lg font-black transition-all cursor-pointer ${
                        isActive 
                          ? 'bg-indigo-600 text-white shadow-md' 
                          : 'bg-gray-50 dark:bg-zinc-900 text-gray-700 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-800'
                      }`}
                    >
                      {cat === '全部' ? '🔍 全部资讯' : cat}
                    </button>
                  );
                })}
              </div>

              {/* Shopping Advertisement display area under categories */}
              <div className="bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-indigo-500/10 dark:from-amber-950/20 dark:via-orange-950/20 dark:to-indigo-950/20 border border-amber-500/20 dark:border-amber-500/10 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xs">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-amber-500/20 text-amber-600 dark:text-amber-400 rounded-xl shrink-0">
                    <Sparkles className="w-5 h-5 animate-bounce" />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-black text-amber-800 dark:text-amber-300">
                      🛒 甄选数智物联商城限时特购
                    </h4>
                    <p className="text-[10px] sm:text-xs text-amber-700/80 dark:text-amber-400/80 mt-0.5 font-sans">
                      精选生鲜、冷冻快手菜、生活实用工具及特惠礼品卡券一网打尽！点击跳转，尊享爆款折扣与极速顺丰包邮。
                    </p>
                  </div>
                </div>
                <a
                  href="#/shop"
                  className="px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white text-xs font-black rounded-xl transition-all shadow-md active:scale-95 shrink-0"
                >
                  立即抢购 →
                </a>
              </div>

            </div>

            {/* Right Column (4 cols): Latest News panel with highly compressed spacing */}
            <div className="lg:col-span-4 bg-gray-50/50 dark:bg-zinc-900/40 rounded-2xl p-3 border border-gray-100 dark:border-zinc-800 space-y-2">
              <div className="flex items-center gap-1.5 text-indigo-600 dark:text-indigo-400 border-b border-gray-100 dark:border-zinc-800 pb-1.5">
                <Flame className="w-3.5 h-3.5 text-rose-500 animate-pulse" />
                <h3 className="text-xs font-black text-gray-900 dark:text-white font-sans">
                  ⚡ 最新时讯速报
                </h3>
              </div>

              <div className="space-y-1.5">
                {latestNewsItems.map((item, index) => (
                  <div 
                    key={item.id}
                    onClick={() => {
                      setSelectedNewsId(item.id);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="group cursor-pointer flex gap-2.5 items-center hover:bg-white dark:hover:bg-zinc-900 p-1.5 rounded-lg transition-all"
                  >
                    <span className="w-4 h-4 bg-rose-500 text-white font-mono text-[9px] font-bold rounded flex items-center justify-center shrink-0">
                      {index + 1}
                    </span>
                    <div className="space-y-0.5 min-w-0 flex-1">
                      <h4 className="text-xs font-bold text-gray-800 dark:text-zinc-200 truncate group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                        {item.title}
                      </h4>
                      <div className="flex items-center gap-1.5 text-[9px] text-gray-400 font-mono">
                        <span>{item.category}</span>
                        <span>•</span>
                        <span>{item.date.split(' ')[1]}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Featured articles (精选文章) & Standard articles list */}
          <div className="space-y-8">
            
            {/* Section A: 精选文章 */}
            {featuredNewsItems.length > 0 && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-gray-900 dark:text-white">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  <h2 className="text-base sm:text-lg font-black tracking-tight font-sans">
                    ✨ 今日精选推荐
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {featuredNewsItems.map((news) => (
                    <div
                      key={news.id}
                      onClick={() => {
                        setSelectedNewsId(news.id);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="flex flex-col bg-white dark:bg-zinc-900 rounded-3xl border border-gray-150 dark:border-zinc-800 overflow-hidden shadow-xs hover:shadow-md hover:-translate-y-1 transition-all duration-300 cursor-pointer group"
                    >
                      <div className="h-48 overflow-hidden relative bg-zinc-950">
                        <img
                          src={news.imageUrl}
                          alt={news.title}
                          className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute top-3 left-3 bg-indigo-600 text-white font-bold text-[9px] px-2 py-0.5 rounded font-mono uppercase shadow-xs">
                          {news.category}
                        </div>
                        <div className="absolute top-3 right-3 bg-amber-500 text-white font-bold text-[9px] px-2 py-0.5 rounded font-sans shadow-xs flex items-center gap-1">
                          <Sparkles className="w-2.5 h-2.5" />
                          <span>精选</span>
                        </div>
                        <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-md text-white font-mono text-[9px] px-2 py-0.5 rounded">
                          ID: #{news.id}
                        </div>
                      </div>

                      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                        <div className="space-y-2">
                          <div className="flex items-center gap-1.5 text-[10px] text-gray-400 dark:text-gray-500 font-mono">
                            <Clock className="w-3.5 h-3.5 text-indigo-500" />
                            <span>{news.date}</span>
                            <span>•</span>
                            <span>作者: {news.publisher.name}</span>
                          </div>
                          <h3 className="text-sm sm:text-base font-black text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors font-sans line-clamp-2 leading-snug">
                            {news.title}
                          </h3>
                          <p className="text-xs text-gray-500 dark:text-gray-400 font-sans font-light line-clamp-3 leading-relaxed">
                            {news.summary}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-gray-50 dark:border-zinc-850 flex items-center justify-between text-xs text-indigo-600 dark:text-indigo-400 font-bold font-sans">
                          <span className="flex items-center gap-1">
                            <span>阅读全文</span>
                            <span className="text-[10px] text-gray-400 font-mono">({news.comments.length} 评论)</span>
                          </span>
                          <span className="group-hover:translate-x-1 transition-transform">→</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Section B: 其他文章 */}
            {otherNewsItems.length > 0 && (
              <div className="space-y-4 pt-4">
                <h2 className="text-base sm:text-lg font-black text-gray-900 dark:text-white tracking-tight font-sans">
                  📖 更多深度时讯
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {otherNewsItems.map((news) => (
                    <div
                      key={news.id}
                      onClick={() => {
                        setSelectedNewsId(news.id);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="flex flex-col bg-white dark:bg-zinc-900 rounded-2xl border border-gray-150 dark:border-zinc-800 overflow-hidden shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 cursor-pointer group"
                    >
                      <div className="h-40 overflow-hidden relative bg-zinc-950">
                        <img
                          src={news.imageUrl}
                          alt={news.title}
                          className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute top-3 left-3 bg-indigo-600 text-white font-bold text-[9px] px-2 py-0.5 rounded font-mono uppercase">
                          {news.category}
                        </div>
                        <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-md text-white font-mono text-[9px] px-2 py-0.5 rounded">
                          ID: #{news.id}
                        </div>
                      </div>

                      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                        <div className="space-y-1.5">
                          <div className="flex items-center gap-1.5 text-[10px] text-gray-400 dark:text-gray-500 font-mono">
                            <Clock className="w-3 h-3 text-indigo-500" />
                            <span>{news.date.split(' ')[0]}</span>
                          </div>
                          <h3 className="text-xs sm:text-sm font-bold text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors font-sans line-clamp-2 leading-snug">
                            {news.title}
                          </h3>
                          <p className="text-[11px] text-gray-500 dark:text-gray-400 font-sans font-light line-clamp-2 leading-relaxed">
                            {news.summary}
                          </p>
                        </div>

                        <div className="pt-2 border-t border-gray-50 dark:border-zinc-850 flex items-center justify-between text-[11px] text-indigo-600 dark:text-indigo-400 font-bold font-sans">
                          <span>阅读文章</span>
                          <span className="group-hover:translate-x-1 transition-transform">→</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Zero results placeholder */}
            {filteredNews.length === 0 && (
              <div className="text-center py-16 bg-gray-50 dark:bg-zinc-900/10 rounded-3xl border border-dashed border-gray-200 dark:border-zinc-800 space-y-2">
                <p className="text-sm text-gray-500 dark:text-gray-400 font-sans font-medium">
                  没有找到符合当前条件的新闻资讯
                </p>
                <p className="text-xs text-gray-400 font-sans">
                  您可以尝试清空搜索条件，或者切换至其他分类板块
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('全部');
                  }}
                  className="mt-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl text-xs transition-all cursor-pointer shadow-xs"
                >
                  重置筛选条件
                </button>
              </div>
            )}

          </div>

        </div>
      )}

    </div>
  );
}
