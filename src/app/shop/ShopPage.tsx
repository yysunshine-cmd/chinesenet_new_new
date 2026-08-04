import React, { useState, useEffect } from 'react';
import { 
  ShoppingBag, 
  Search, 
  Star, 
  Tag, 
  ChevronRight, 
  Plus, 
  Minus, 
  ShoppingCart, 
  Trash2, 
  Sparkles, 
  Percent, 
  Utensils, 
  Shirt, 
  Wrench, 
  CreditCard, 
  ArrowRight,
  Filter,
  Check,
  X
} from 'lucide-react';
import { 
  ProductItem, 
  CATEGORIES_TREE, 
  SHOP_PRODUCTS, 
  getLocalCart, 
  saveLocalCart 
} from './shopData';

interface ShopPageProps {
  isCloudflareLoaded: boolean;
}

interface FilterState {
  type: 'special' | 'category' | 'subCategory';
  value: string;
  label: string;
  parentCategory?: string; // If subCategory, record the parent category
}

export default function ShopPage({ isCloudflareLoaded }: ShopPageProps) {
  // 1. Core States
  const [products, setProducts] = useState<ProductItem[]>(SHOP_PRODUCTS);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Active Filter state
  const [currentFilter, setCurrentFilter] = useState<FilterState>({
    type: 'special',
    value: 'recommend',
    label: '默认推荐'
  });

  // Category collapse state (for main categories)
  const [expandedCategories, setExpandedCategories] = useState<string[]>(['食品', '工具']);

  // Cart State
  const [cart, setCart] = useState<{ productId: string; count: number }[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Mobile navigation drawer toggle for categories
  const [isMobileCategoryOpen, setIsMobileCategoryOpen] = useState(false);

  // Order Flow States
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);
  const [shippingAddress, setShippingAddress] = useState('北京市朝阳区高新数字科技园区A座9层');
  const [paymentMethod, setPaymentMethod] = useState<'wechat' | 'alipay' | 'card'>('wechat');

  // Load cart from localStorage
  useEffect(() => {
    const localCart = getLocalCart();
    setCart(localCart);
  }, []);

  const handleUpdateCart = (newCart: { productId: string; count: number }[]) => {
    setCart(newCart);
    saveLocalCart(newCart);
  };

  // Add item to cart
  const handleAddToCart = (productId: string) => {
    const existing = cart.find(item => item.productId === productId);
    let newCart;
    if (existing) {
      newCart = cart.map(item => 
        item.productId === productId ? { ...item, count: item.count + 1 } : item
      );
    } else {
      newCart = [...cart, { productId, count: 1 }];
    }
    handleUpdateCart(newCart);
    
    // Tiny animation / notify
    const el = document.getElementById(`prod-card-${productId}`);
    if (el) {
      el.classList.add('scale-98', 'border-indigo-500');
      setTimeout(() => {
        el.classList.remove('scale-98', 'border-indigo-500');
      }, 200);
    }
  };

  // Adjust cart count
  const handleAdjustCount = (productId: string, amount: number) => {
    const item = cart.find(i => i.productId === productId);
    if (!item) return;

    const targetCount = item.count + amount;
    let newCart;
    if (targetCount <= 0) {
      newCart = cart.filter(i => i.productId !== productId);
    } else {
      newCart = cart.map(i => 
        i.productId === productId ? { ...i, count: targetCount } : i
      );
    }
    handleUpdateCart(newCart);
  };

  // Clear Cart
  const handleClearCart = () => {
    if (window.confirm('您确定要清空购物车吗？')) {
      handleUpdateCart([]);
    }
  };

  // Toggle expanded categories in left sidebar
  const toggleExpand = (catName: string) => {
    if (expandedCategories.includes(catName)) {
      setExpandedCategories(expandedCategories.filter(c => c !== catName));
    } else {
      setExpandedCategories([...expandedCategories, catName]);
    }
  };

  // Filter products matching current selection & search
  const filteredProducts = products.filter(item => {
    // 1. Category Tree Filter
    let matchesCategory = true;
    if (currentFilter.type === 'special') {
      if (currentFilter.value === 'recommend') {
        matchesCategory = item.isRecommended;
      } else if (currentFilter.value === 'discount') {
        matchesCategory = item.isDiscounted;
      }
    } else if (currentFilter.type === 'category') {
      matchesCategory = item.category === currentFilter.value;
    } else if (currentFilter.type === 'subCategory') {
      matchesCategory = item.category === currentFilter.parentCategory && item.subCategory === currentFilter.value;
    }

    // 2. Search Query Filter (Checks title, description, tags)
    let matchesSearch = true;
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      matchesSearch = 
        item.title.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q) ||
        item.tags.some(tag => tag.toLowerCase().includes(q));
    }

    return matchesCategory && matchesSearch;
  });

  // Calculate cart metrics
  const totalCartItems = cart.reduce((acc, item) => acc + item.count, 0);
  const totalCartPrice = cart.reduce((acc, cartItem) => {
    const prod = products.find(p => p.id === cartItem.productId);
    return acc + (prod ? prod.price * cartItem.count : 0);
  }, 0);

  // Trigger simulated purchase/checkout modal
  const handleCheckout = () => {
    if (cart.length === 0) return;
    setIsCheckingOut(true);
  };

  const handleConfirmPayment = () => {
    setIsCheckingOut(false);
    setCheckoutSuccess(true);
    // Clear cart upon successful order
    handleUpdateCart([]);
  };

  // Category Icon Resolver
  const getCategoryIcon = (catName: string) => {
    switch (catName) {
      case '默认推荐': return <Sparkles className="w-4 h-4 text-amber-500" />;
      case '特价折扣': return <Percent className="w-4 h-4 text-rose-500 animate-pulse" />;
      case '食品': return <Utensils className="w-4 h-4 text-emerald-500" />;
      case '服装': return <Shirt className="w-4 h-4 text-indigo-500" />;
      case '工具': return <Wrench className="w-4 h-4 text-amber-600" />;
      case '优惠劵、购物卡': return <CreditCard className="w-4 h-4 text-purple-500" />;
      default: return <Tag className="w-4 h-4 text-gray-400" />;
    }
  };

  // Render Product Card Helper to ensure consistent sizing and style across grids
  const renderProductCard = (p: ProductItem) => {
    const countInCart = cart.find(item => item.productId === p.id)?.count || 0;
    
    return (
      <div
        key={p.id}
        id={`prod-card-${p.id}`}
        className="flex flex-col bg-white dark:bg-zinc-900 border border-gray-150 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 group"
      >
        {/* Cover image & labels */}
        <div className="h-44 overflow-hidden relative bg-zinc-950">
          <img 
            src={p.imageUrl} 
            alt={p.title} 
            className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500" 
            referrerPolicy="no-referrer" 
          />
          
          {/* Subcategory flag */}
          {p.subCategory && (
            <span className="absolute top-3 left-3 bg-indigo-600 text-white font-bold text-[9px] px-2 py-0.5 rounded font-mono uppercase tracking-wide shadow-xs">
              {p.subCategory}
            </span>
          )}

          {/* Sale/Discount flag */}
          {p.isDiscounted && (
            <span className="absolute top-3 right-3 bg-rose-600 text-white font-black text-[9px] px-2 py-0.5 rounded shadow-xs flex items-center gap-0.5">
              <Percent className="w-2.5 h-2.5" />
              <span>特价折扣</span>
            </span>
          )}

          {/* Rating bubble */}
          <div className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-md text-white font-mono text-[9px] px-2 py-0.5 rounded flex items-center gap-1">
            <Star className="w-2.5 h-2.5 fill-current text-amber-400" />
            <span>{p.rating}</span>
          </div>
        </div>

        {/* Meta info & descriptions */}
        <div className="p-4 flex-1 flex flex-col justify-between space-y-4">
          <div className="space-y-1.5">
            {/* Tags */}
            <div className="flex flex-wrap gap-1.5">
              {p.tags.map((tag, idx) => (
                <span 
                  key={idx} 
                  className="text-[9px] px-1.5 py-0.5 rounded bg-gray-50 dark:bg-zinc-800 text-gray-500 dark:text-zinc-400 font-bold border border-gray-100 dark:border-zinc-750"
                >
                  #{tag}
                </span>
              ))}
            </div>

            {/* Title */}
            <h4 className="text-xs sm:text-sm font-black text-gray-900 dark:text-white leading-snug group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
              {p.title}
            </h4>

            {/* Desc */}
            <p className="text-[11px] text-gray-500 dark:text-gray-400 line-clamp-2 leading-relaxed">
              {p.desc}
            </p>
          </div>

          {/* Footer Actions & Price */}
          <div className="pt-3 border-t border-gray-50 dark:border-zinc-850 space-y-3">
            {/* Price Area */}
            <div className="flex items-baseline justify-between">
              <div className="flex items-baseline gap-1.5">
                <span className="text-xs text-gray-400 font-sans">现价</span>
                <span className="text-base sm:text-lg font-black font-mono text-emerald-500">
                  ¥ {p.price.toFixed(1)}
                </span>
                {p.originalPrice && (
                  <span className="text-[10px] text-gray-400 line-through font-mono">
                    ¥ {p.originalPrice}
                  </span>
                )}
              </div>
              <span className="text-[10px] text-gray-400 font-mono">
                已售 {p.sales} 件
              </span>
            </div>

            {/* Order Controls */}
            <div className="flex gap-2">
              {countInCart > 0 ? (
                <div className="flex-1 flex items-center justify-between bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/50 rounded-xl px-2 h-9">
                  <button
                    onClick={() => handleAdjustCount(p.id, -1)}
                    className="w-6 h-6 rounded-lg bg-white dark:bg-zinc-800 hover:bg-gray-100 flex items-center justify-center text-gray-600 dark:text-zinc-300 cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-xs font-black font-mono text-indigo-600 dark:text-indigo-400">
                    {countInCart} 件
                  </span>
                  <button
                    onClick={() => handleAddToCart(p.id)}
                    className="w-6 h-6 rounded-lg bg-white dark:bg-zinc-800 hover:bg-gray-100 flex items-center justify-center text-gray-600 dark:text-zinc-300 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => handleAddToCart(p.id)}
                  className="flex-1 py-1.5 px-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>加入购物车</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-[1650px] mx-auto px-3 sm:px-4 md:px-6 space-y-6 py-6 text-gray-800 dark:text-zinc-200" id="shop-page">
      
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-100 dark:border-zinc-800 pb-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
            <h1 className="text-xl sm:text-2xl font-black tracking-tight text-gray-900 dark:text-white font-sans">
              甄选数智物联商城
            </h1>
          </div>
          <p className="text-xs text-gray-400 font-sans">
            产地直采、品质保障、冷链直达、24小时闪电智能发仓
          </p>
        </div>

        {/* Floating Cart Entry Bubble */}
        <button
          onClick={() => setIsCartOpen(true)}
          className="relative flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-black text-xs transition-all shadow-md hover:shadow-indigo-500/20 active:scale-95 cursor-pointer self-start md:self-auto"
        >
          <ShoppingCart className="w-4 h-4" />
          <span>购物车</span>
          {totalCartItems > 0 && (
            <span className="absolute -top-2 -right-2 w-5.5 h-5.5 bg-rose-500 border-2 border-white dark:border-zinc-900 text-[10px] font-black rounded-full flex items-center justify-center animate-bounce">
              {totalCartItems}
            </span>
          )}
          <span className="font-mono bg-indigo-700 px-1.5 py-0.5 rounded text-[10px]">
            ¥ {totalCartPrice.toFixed(1)}
          </span>
        </button>
      </div>

      {/* Mobile quick category button */}
      <div className="lg:hidden flex gap-2">
        <button
          onClick={() => setIsMobileCategoryOpen(!isMobileCategoryOpen)}
          className="flex-1 flex items-center justify-between px-4 py-3 bg-gray-50 dark:bg-zinc-900 border border-gray-150 dark:border-zinc-800 rounded-2xl text-xs font-bold"
        >
          <span className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-indigo-500" />
            <span>分类筛选器：<strong className="text-indigo-600 dark:text-indigo-400">{currentFilter.label}</strong></span>
          </span>
          <ChevronRight className={`w-4 h-4 transition-transform ${isMobileCategoryOpen ? 'rotate-90' : ''}`} />
        </button>
      </div>

      {/* Upper Grid Layout: Left categories sidebar, Right search & initial products */}
      <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-6 items-start">
        
        {/* ==================== Left Sidebar Column (左侧分类) ==================== */}
        <div className={`lg:col-span-1 ${isMobileCategoryOpen ? 'block' : 'hidden lg:block'}`}>
          <div className="bg-white dark:bg-zinc-900 border border-gray-150 dark:border-zinc-800 rounded-2xl p-4 shadow-xs space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-gray-50 dark:border-zinc-800">
                <span className="text-[11px] font-black tracking-wider text-gray-400 dark:text-zinc-500 uppercase font-mono">
                  商品分类导航
                </span>
                <span className="text-[10px] bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 font-bold px-1.5 py-0.5 rounded">
                  全品类
                </span>
              </div>

              {/* Tree Navigation Root */}
              <div className="space-y-1.5">
                {CATEGORIES_TREE.map((node) => {
                  const isSpecial = node.isSpecial;
                  const hasSubs = !!node.subCategories;
                  
                  // Determine active status
                  const isNodeActive = 
                    (isSpecial && currentFilter.type === 'special' && currentFilter.value === node.id) ||
                    (!isSpecial && currentFilter.type === 'category' && currentFilter.value === node.name);

                  const isExpanded = expandedCategories.includes(node.name);

                  return (
                    <div key={node.id} className="space-y-1">
                      {/* Main Node Link */}
                      <div className="flex items-center justify-between group">
                        <button
                          onClick={() => {
                            if (isSpecial) {
                              setCurrentFilter({
                                type: 'special',
                                value: node.id,
                                label: node.name
                              });
                            } else {
                              setCurrentFilter({
                                type: 'category',
                                value: node.name,
                                label: node.name
                              });
                            }
                            // Automatically expand on click
                            if (hasSubs && !isExpanded) {
                              toggleExpand(node.name);
                            }
                            setIsMobileCategoryOpen(false); // Close on mobile
                          }}
                          className={`flex-1 flex items-center gap-2 px-2.5 py-2 rounded-xl text-base font-black transition-all text-left cursor-pointer ${
                            isNodeActive
                              ? 'bg-indigo-600 text-white shadow-xs'
                              : 'text-gray-700 dark:text-zinc-300 hover:bg-gray-50 dark:hover:bg-zinc-850'
                          }`}
                        >
                          <span className="shrink-0">
                            {getCategoryIcon(node.name)}
                          </span>
                          <span className="truncate">{node.name}</span>
                        </button>

                        {/* Expand/Collapse Chevron for parents with subcategories */}
                        {hasSubs && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleExpand(node.name);
                            }}
                            className="p-1.5 text-gray-400 hover:text-gray-600 dark:hover:text-zinc-200 cursor-pointer"
                          >
                            <ChevronRight className={`w-3.5 h-3.5 transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
                          </button>
                        )}
                      </div>

                      {/* Subcategories render (左侧分类：支持可选详细分类) */}
                      {hasSubs && isExpanded && (
                        <div className="pl-3.5 space-y-1 border-l-2 border-indigo-50 dark:border-zinc-800 ml-4 pt-1 pb-1">
                          {node.subCategories?.map((sub) => {
                            const isSubActive = currentFilter.type === 'subCategory' && currentFilter.value === sub.name;
                            return (
                              <button
                                key={sub.id}
                                onClick={() => {
                                  setCurrentFilter({
                                    type: 'subCategory',
                                    value: sub.name,
                                    label: `${node.name} — ${sub.name}`,
                                    parentCategory: node.name
                                  });
                                  setIsMobileCategoryOpen(false); // Close on mobile
                                }}
                                className={`w-full flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-base font-normal transition-all text-left cursor-pointer ${
                                  isSubActive
                                    ? 'text-indigo-600 dark:text-indigo-400 bg-indigo-50/50 dark:bg-indigo-950/20 font-black'
                                    : 'text-gray-500 dark:text-zinc-400 hover:text-gray-800 dark:hover:text-zinc-100 hover:bg-gray-50/50 dark:hover:bg-zinc-850/50'
                                }`}
                              >
                                <span className="text-[10px] text-gray-300 dark:text-zinc-600">—</span>
                                <span className="truncate">{sub.name}</span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Shopping Policy Perks Card */}
            <div className="bg-gradient-to-br from-indigo-500/5 to-purple-500/5 border border-indigo-50/50 dark:border-zinc-850 p-2.5 rounded-xl space-y-1.5">
              <span className="text-[9px] font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-widest block font-mono">
                平台专享保障
              </span>
              <ul className="space-y-1 text-[10px] text-gray-500 dark:text-zinc-400 font-sans">
                <li className="flex items-center gap-1">
                  <span className="w-1 h-1 bg-emerald-500 rounded-full shrink-0" />
                  <span>顺丰冷链/客专直配</span>
                </li>
                <li className="flex items-center gap-1">
                  <span className="w-1 h-1 bg-emerald-500 rounded-full shrink-0" />
                  <span>7天无理由随心退</span>
                </li>
                <li className="flex items-center gap-1">
                  <span className="w-1 h-1 bg-emerald-500 rounded-full shrink-0" />
                  <span>正品行货假一赔十</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* ==================== Right Column: Search & Top Products ==================== */}
        <div className="flex flex-col gap-6">
          
          {/* Search bar area - aligned at the top of the right products column */}
          <div className="bg-white dark:bg-zinc-900 border border-gray-150 dark:border-zinc-800 p-4 sm:p-5 rounded-3xl shadow-xs space-y-4">
            
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
              
              {/* Category Breadcrumb Label */}
              <div className="flex items-center gap-2 self-start sm:self-auto">
                <span className="text-xs text-gray-400 font-sans">当前位置：</span>
                <span className="text-xs bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-400 px-3 py-1 rounded-full font-black font-sans">
                  {currentFilter.label}
                </span>
                {searchQuery && (
                  <>
                    <span className="text-xs text-gray-300">/</span>
                    <span className="text-xs bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-400 px-3 py-1 rounded-full font-sans font-medium max-w-[120px] truncate">
                      搜索："{searchQuery}"
                    </span>
                  </>
                )}
              </div>

              {/* Reset filter options if any filter is active */}
              {(currentFilter.value !== 'recommend' || searchQuery !== '') && (
                <button
                  onClick={() => {
                    setCurrentFilter({ type: 'special', value: 'recommend', label: '默认推荐' });
                    setSearchQuery('');
                  }}
                  className="text-[11px] font-black text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 cursor-pointer"
                >
                  [ 重置并返回默认推荐 ]
                </button>
              )}
            </div>

            {/* Right side top search box */}
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="搜索商品名称、品牌、精选标签、或配料描述..."
                className="w-full px-4 py-3 pl-11 pr-20 rounded-2xl bg-gray-50 dark:bg-zinc-950 border border-gray-200 dark:border-zinc-850 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-gray-800 dark:text-zinc-100 shadow-inner"
              />
              <Search className="absolute left-4 top-3.5 w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-16 top-2.5 px-2 py-1.5 text-[10px] bg-white dark:bg-zinc-800 hover:bg-gray-100 text-gray-400 rounded-lg cursor-pointer font-black"
                >
                  清空
                </button>
              )}
              
              <div className="absolute right-3 top-2.5 bg-indigo-100 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-400 text-[10px] px-2 py-1.5 rounded-lg font-mono font-bold">
                已筛选: {filteredProducts.length} 款
              </div>
            </div>

          </div>

          {/* Upper Products Grid (shows first 6 filtered products to match or exceed the category column's height) */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredProducts.slice(0, 6).map((p) => renderProductCard(p))}
            </div>
          ) : (
            <div className="text-center py-16 bg-gray-50 dark:bg-zinc-900/10 rounded-3xl border border-dashed border-gray-200 dark:border-zinc-800 space-y-2">
              <p className="text-sm text-gray-500 dark:text-gray-400 font-sans font-medium">
                没有找到符合筛选条件的优质好货
              </p>
              <p className="text-xs text-gray-400 font-sans">
                您可以尝试换个搜索关键词，或者在左侧侧边栏切换其他品类
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setCurrentFilter({ type: 'special', value: 'recommend', label: '默认推荐' });
                }}
                className="mt-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl text-xs transition-all cursor-pointer shadow-xs"
              >
                重置分类与搜索
              </button>
            </div>
          )}

        </div>

      </div>

      {/* ==================== Lower Section: Full-Width Product Display Area ==================== */}
      {filteredProducts.length > 6 && (
        <div className="pt-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {filteredProducts.slice(6).map((p) => renderProductCard(p))}
          </div>
        </div>
      )}

      {/* ==================== 4. Side Shopping Cart Drawer Panel ==================== */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end animate-fade-in">
          {/* Overlay dismissal */}
          <div className="absolute inset-0" onClick={() => setIsCartOpen(false)} />
          
          {/* Drawer Card */}
          <div className="relative w-full max-w-md bg-white dark:bg-zinc-900 h-full border-l border-gray-100 dark:border-zinc-800 shadow-2xl flex flex-col justify-between overflow-hidden animate-slide-left">
            
            {/* Header */}
            <div className="p-5 border-b border-gray-100 dark:border-zinc-800 flex items-center justify-between bg-gray-50 dark:bg-zinc-900/80">
              <div className="flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                <h3 className="text-base font-black text-gray-900 dark:text-white">
                  您的智能购物车
                </h3>
                <span className="text-[10px] bg-indigo-100 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-400 font-mono font-black px-1.5 py-0.5 rounded-full">
                  {totalCartItems}件
                </span>
              </div>
              
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-1 rounded-lg bg-gray-100 dark:bg-zinc-800 text-gray-400 hover:text-gray-600 dark:hover:text-zinc-200 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Cart body items list */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {cart.length > 0 ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs text-gray-400 font-mono pb-2 border-b border-gray-50 dark:border-zinc-850">
                    <span>商品详细目录</span>
                    <button
                      onClick={handleClearCart}
                      className="text-rose-500 hover:text-rose-600 flex items-center gap-1 font-sans font-bold"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>清空购物车</span>
                    </button>
                  </div>

                  {cart.map((cartItem) => {
                    const prod = products.find(p => p.id === cartItem.productId);
                    if (!prod) return null;

                    return (
                      <div key={cartItem.productId} className="flex gap-4 items-center bg-gray-50/50 dark:bg-zinc-850/50 p-3 rounded-xl border border-gray-100 dark:border-zinc-800">
                        {/* thumbnail */}
                        <div className="w-14 h-14 rounded-lg overflow-hidden shrink-0 bg-zinc-900">
                          <img 
                            src={prod.imageUrl} 
                            alt={prod.title}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>

                        <div className="flex-1 min-w-0 space-y-1">
                          <h4 className="text-xs font-bold text-gray-900 dark:text-white truncate">
                            {prod.title}
                          </h4>
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-mono font-black text-emerald-500">
                              ¥ {prod.price.toFixed(1)}
                            </span>
                            <span className="text-[10px] text-gray-400">
                              子类: {prod.subCategory || '全款'}
                            </span>
                          </div>
                        </div>

                        {/* quantity modifiers */}
                        <div className="flex items-center gap-2 border border-gray-150 dark:border-zinc-750 bg-white dark:bg-zinc-900 rounded-lg p-0.5">
                          <button
                            onClick={() => handleAdjustCount(prod.id, -1)}
                            className="w-5 h-5 rounded hover:bg-gray-100 flex items-center justify-center text-gray-500 dark:text-zinc-400 cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-mono font-bold w-6 text-center">
                            {cartItem.count}
                          </span>
                          <button
                            onClick={() => handleAddToCart(prod.id)}
                            className="w-5 h-5 rounded hover:bg-gray-100 flex items-center justify-center text-gray-500 dark:text-zinc-400 cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-3">
                  <ShoppingCart className="w-12 h-12 text-gray-300 dark:text-zinc-700 animate-pulse" />
                  <p className="text-xs text-gray-500 dark:text-gray-400 font-sans">
                    购物车中空空如也，快去商城挑选心仪之物吧
                  </p>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="px-4 py-2 bg-indigo-100 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-400 text-xs font-bold rounded-xl hover:bg-indigo-200 transition-colors"
                  >
                    返回选购
                  </button>
                </div>
              )}
            </div>

            {/* Bottom Footer Price & checkout button */}
            {cart.length > 0 && (
              <div className="p-5 border-t border-gray-100 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-900/80 space-y-4">
                
                <div className="space-y-1.5 text-xs text-gray-500 dark:text-zinc-400 font-sans">
                  <div className="flex justify-between">
                    <span>货品总数</span>
                    <span className="font-mono font-bold">{totalCartItems} 件</span>
                  </div>
                  <div className="flex justify-between">
                    <span>智能运费</span>
                    <span className="text-emerald-500 font-bold">免邮专享</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-900 dark:text-white pt-2 border-t border-gray-150 dark:border-zinc-800 font-black">
                    <span>预估总额</span>
                    <span className="font-mono text-emerald-500 text-base">
                      ¥ {totalCartPrice.toFixed(1)}
                    </span>
                  </div>
                </div>

                <button
                  onClick={handleCheckout}
                  className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-black rounded-xl transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer active:scale-98"
                >
                  <span>立即去安全结算</span>
                  <ArrowRight className="w-4 h-4 animate-bounce-horizontal" />
                </button>
              </div>
            )}

          </div>
        </div>
      )}

      {/* ==================== 5. Simulated Checkout Modal (结算表单) ==================== */}
      {isCheckingOut && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-zinc-900 rounded-3xl p-6 sm:p-8 max-w-md w-full border border-gray-150 dark:border-zinc-800 space-y-6 shadow-2xl animate-scale-up text-left">
            
            <div className="flex items-center justify-between border-b border-gray-50 dark:border-zinc-800 pb-3">
              <h4 className="text-base font-black text-gray-900 dark:text-white font-sans flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                <span>收银台智能结算安全网关</span>
              </h4>
              <button 
                onClick={() => setIsCheckingOut(false)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-zinc-200 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Address Selection */}
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-gray-400 dark:text-zinc-500 uppercase block font-mono">
                配送地址 (顺丰航发专属)
              </label>
              <input 
                type="text" 
                value={shippingAddress}
                onChange={(e) => setShippingAddress(e.target.value)}
                placeholder="请输入详细的收货地址..."
                className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-gray-800 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                required
              />
            </div>

            {/* Payment Options */}
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-gray-400 dark:text-zinc-500 uppercase block font-mono">
                选择快捷支付手段
              </label>
              <div className="grid grid-cols-3 gap-2.5">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('wechat')}
                  className={`py-2 px-3 rounded-xl text-[11px] font-bold border transition-all flex flex-col items-center gap-1 cursor-pointer ${
                    paymentMethod === 'wechat'
                      ? 'bg-emerald-50 border-emerald-500 text-emerald-700 dark:bg-emerald-950/20 dark:text-emerald-400'
                      : 'bg-white dark:bg-zinc-850 text-gray-500 border-gray-200 dark:border-zinc-750'
                  }`}
                >
                  <span className="font-sans text-[10px]">微信支付</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('alipay')}
                  className={`py-2 px-3 rounded-xl text-[11px] font-bold border transition-all flex flex-col items-center gap-1 cursor-pointer ${
                    paymentMethod === 'alipay'
                      ? 'bg-sky-50 border-sky-500 text-sky-700 dark:bg-sky-950/20 dark:text-sky-400'
                      : 'bg-white dark:bg-zinc-850 text-gray-500 border-gray-200 dark:border-zinc-750'
                  }`}
                >
                  <span className="font-sans text-[10px]">支付宝</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`py-2 px-3 rounded-xl text-[11px] font-bold border transition-all flex flex-col items-center gap-1 cursor-pointer ${
                    paymentMethod === 'card'
                      ? 'bg-indigo-50 border-indigo-500 text-indigo-700 dark:bg-indigo-950/20 dark:text-indigo-400'
                      : 'bg-white dark:bg-zinc-850 text-gray-500 border-gray-200 dark:border-zinc-750'
                  }`}
                >
                  <span className="font-sans text-[10px]">银联快付</span>
                </button>
              </div>
            </div>

            {/* Financial Summary */}
            <div className="bg-gray-50 dark:bg-zinc-850 p-4 rounded-2xl border border-gray-100 dark:border-zinc-750 space-y-1.5 text-xs text-gray-500 dark:text-zinc-400 font-mono">
              <div className="flex justify-between">
                <span>订单预估额:</span>
                <span>¥ {totalCartPrice.toFixed(1)}</span>
              </div>
              <div className="flex justify-between text-emerald-500 font-bold">
                <span>首单专属红包优惠:</span>
                <span>- ¥ 10.0</span>
              </div>
              <div className="flex justify-between text-gray-900 dark:text-white font-black text-sm pt-2 border-t border-gray-150 dark:border-zinc-750">
                <span>实付金额:</span>
                <span className="text-rose-500 font-mono">¥ {(Math.max(0, totalCartPrice - 10)).toFixed(1)}</span>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setIsCheckingOut(false)}
                className="flex-1 py-2.5 rounded-xl border border-gray-200 dark:border-zinc-700 text-gray-500 hover:bg-gray-50 dark:hover:bg-zinc-850 text-xs font-bold transition-all cursor-pointer"
              >
                取消
              </button>
              <button
                onClick={handleConfirmPayment}
                className="flex-1 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-all shadow-md cursor-pointer flex items-center justify-center gap-1"
              >
                <Check className="w-3.5 h-3.5" />
                <span>确认并支付</span>
              </button>
            </div>

          </div>
        </div>
      )}

      {/* ==================== 6. Successful Order Popup Modal ==================== */}
      {checkoutSuccess && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-zinc-900 rounded-3xl p-6 sm:p-8 max-w-sm w-full border border-gray-150 dark:border-zinc-800 text-center space-y-4 shadow-2xl animate-scale-up">
            <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-950/45 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto text-xl font-bold">
              ✓
            </div>
            
            <h4 className="text-base sm:text-lg font-black font-sans text-gray-900 dark:text-white">
              微信/支付宝扣款成功
            </h4>
            
            <p className="text-xs text-gray-500 dark:text-gray-400 font-sans leading-relaxed">
              您的专属包裹已提交至智能无人云仓发货总网。我们将在2小时内进行装箱，并以全程冷链航空快件发出，敬请期待！
            </p>

            <button
              onClick={() => setCheckoutSuccess(false)}
              className="w-full py-2.5 bg-gray-900 dark:bg-zinc-850 hover:bg-gray-800 text-white font-bold text-xs rounded-xl transition-all cursor-pointer"
            >
              我知道了
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
