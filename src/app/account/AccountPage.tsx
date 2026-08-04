import React, { useState } from 'react';
import { User, CreditCard, Ticket, Settings, History, LogOut, Check, Plus, ShieldCheck } from 'lucide-react';

export default function AccountPage() {
  const [coupons, setCoupons] = useState([
    { id: 'cp1', code: 'ECOM50', name: '全品类立减券', value: '¥50', condition: '满 ¥299 可用', expiry: '2026-08-31', status: 'valid' },
    { id: 'cp2', code: 'FREESHIP', name: '顺丰包邮券', value: '免邮', condition: '无门槛可用', expiry: '2026-09-15', status: 'valid' },
  ]);

  const [shoppingCards, setShoppingCards] = useState([
    { id: 'sc1', number: 'CARD-8899-2026', balance: 500, type: '铂金卡', activeDate: '2026-07-01' }
  ]);

  const [redemptionCode, setRedemptionCode] = useState('');
  const [redeemSuccess, setRedeemSuccess] = useState('');
  const [redeemError, setRedeemError] = useState('');

  // Handle mock shopping card redemption
  const handleRedeem = (e: React.FormEvent) => {
    e.preventDefault();
    setRedeemSuccess('');
    setRedeemError('');

    if (!redemptionCode.trim()) {
      setRedeemError('请输入兑换券或购物卡密码！');
      return;
    }

    const code = redemptionCode.trim().toUpperCase();

    if (code.startsWith('GIFT') || code.startsWith('CARD')) {
      const value = Math.floor(Math.random() * 200) + 100;
      const newCard = {
        id: `sc-${Date.now()}`,
        number: `CARD-${Math.floor(Math.random() * 9000 + 1000)}-2026`,
        balance: value,
        type: '通用购物卡',
        activeDate: new Date().toISOString().split('T')[0]
      };
      setShoppingCards(prev => [...prev, newCard]);
      setRedeemSuccess(`兑换成功！已为您绑定面值 ¥${value} 的【${newCard.type}】！`);
      setRedemptionCode('');
    } else if (code.startsWith('DISC') || code.startsWith('VIP')) {
      const newCoupon = {
        id: `cp-${Date.now()}`,
        code: code,
        name: '特惠专属立减券',
        value: '¥30',
        condition: '满 ¥199 可用',
        expiry: '2026-10-31',
        status: 'valid'
      };
      setCoupons(prev => [...prev, newCoupon]);
      setRedeemSuccess(`兑换成功！获得 ¥30 专享优惠券一张！`);
      setRedemptionCode('');
    } else {
      setRedeemError('无效的卡券兑换码，请检查后再试。提示：输入 GIFT 或 DISC 体验兑换！');
    }
  };

  return (
    <div className="space-y-8 pb-16 animate-fade-in max-w-[1650px] mx-auto px-3 sm:px-4 md:px-6 mt-4" id="account-page">
      
      {/* Top Banner & User Profile */}
      <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-gray-100 dark:border-zinc-800 p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
        <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-indigo-50 dark:bg-zinc-800 border-2 border-indigo-600/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400 relative">
            <User className="w-10 h-10 sm:w-12 sm:h-12" />
            <span className="absolute bottom-0 right-0 bg-emerald-500 text-white text-[10px] px-1.5 py-0.5 rounded-full font-bold">在线</span>
          </div>
          <div className="space-y-1">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <h2 className="text-xl sm:text-2xl font-black tracking-tight text-gray-900 dark:text-white">
                VIP尊贵会员_0812
              </h2>
              <span className="bg-indigo-100 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 text-[10px] font-bold px-2 py-0.5 rounded font-mono">
                LV.4 GOLD
              </span>
            </div>
            <p className="text-xs text-gray-400 dark:text-gray-500 font-mono">邮箱账号: account_user@example.com</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 font-sans">账户类型: 云端边缘多媒体 & 购物联合卡会员</p>
          </div>
        </div>

        {/* Account balance and quick settings summary */}
        <div className="flex items-center gap-6 flex-wrap justify-center">
          <div className="text-center sm:text-right p-4 bg-gray-50 dark:bg-zinc-950 rounded-2xl border border-gray-150 dark:border-zinc-850">
            <span className="block text-[10px] text-gray-400 uppercase tracking-widest font-mono">购物钱包余额</span>
            <span className="block text-xl sm:text-2xl font-black font-mono text-emerald-500 mt-0.5">
              ¥ {shoppingCards.reduce((acc, card) => acc + card.balance, 0)}.00
            </span>
          </div>
          <div className="text-center sm:text-right p-4 bg-gray-50 dark:bg-zinc-950 rounded-2xl border border-gray-150 dark:border-zinc-850">
            <span className="block text-[10px] text-gray-400 uppercase tracking-widest font-mono">可用优惠券</span>
            <span className="block text-xl sm:text-2xl font-black font-mono text-indigo-600 dark:text-indigo-400 mt-0.5">
              {coupons.length} 张
            </span>
          </div>
        </div>
      </div>

      {/* Grid: 2 columns - left (coupons/cards), right (settings/actions) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left column (8 cols) - Cards and Coupons */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Card/Coupon Redeeming Form */}
          <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-gray-100 dark:border-zinc-800 p-6 shadow-sm">
            <h3 className="text-base font-bold text-gray-900 dark:text-white font-sans flex items-center gap-2 mb-3">
              <CreditCard className="w-5 h-5 text-indigo-500" />
              <span>卡券、购物卡兑换中心</span>
            </h3>
            <p className="text-xs text-gray-400 dark:text-gray-500 mb-4 font-sans">
              在此处输入您购买或获赠的购物卡密码、折扣活动兑换码，即可一键充值绑定到当前账户。
            </p>

            <form onSubmit={handleRedeem} className="flex gap-2 max-w-lg">
              <input
                type="text"
                value={redemptionCode}
                onChange={(e) => setRedemptionCode(e.target.value)}
                placeholder="请输入卡号/密码，如: GIFT100 或 DISC2026"
                className="flex-1 text-xs font-mono px-3 py-2 bg-gray-50 dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 rounded-xl text-gray-800 dark:text-gray-100 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 transition-all cursor-pointer shadow-sm"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>立即绑定</span>
              </button>
            </form>

            {redeemSuccess && (
              <div className="mt-3 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 text-xs font-sans flex items-start gap-1.5">
                <Check className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>{redeemSuccess}</span>
              </div>
            )}

            {redeemError && (
              <div className="mt-3 p-3 rounded-xl bg-rose-50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-400 text-xs font-sans">
                {redeemError}
              </div>
            )}
          </div>

          {/* List of active Shopping Cards ("购物卡") */}
          <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-gray-100 dark:border-zinc-800 p-6 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-gray-900 dark:text-white font-sans flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-indigo-500" />
              <span>绑定购物卡 (礼品卡钱包)</span>
            </h3>

            {shoppingCards.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {shoppingCards.map(card => (
                  <div 
                    key={card.id}
                    className="p-5 rounded-2xl bg-gradient-to-br from-zinc-900 to-indigo-950 text-white border border-indigo-950 relative overflow-hidden shadow-sm flex flex-col justify-between h-36"
                  >
                    <div className="absolute -top-10 -right-10 w-28 h-28 bg-indigo-500/10 rounded-full blur-xl" />
                    
                    <div className="flex justify-between items-start relative z-10">
                      <div>
                        <span className="text-[10px] font-bold text-indigo-300 uppercase font-sans tracking-wide">
                          {card.type}
                        </span>
                        <p className="text-xs font-mono text-gray-300 mt-0.5">{card.number}</p>
                      </div>
                      <ShieldCheck className="w-5 h-5 text-emerald-400" />
                    </div>

                    <div className="relative z-10 flex justify-between items-end">
                      <div>
                        <span className="block text-[9px] text-gray-400 font-sans">卡内余额</span>
                        <span className="text-lg sm:text-xl font-bold font-mono text-emerald-400">¥ {card.balance}.00</span>
                      </div>
                      <span className="text-[9px] text-gray-400 font-mono">启用日期: {card.activeDate}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-gray-500 py-4 text-center font-sans">暂无绑定的购物卡数据</p>
            )}
          </div>

          {/* List of coupons ("优惠券") */}
          <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-gray-100 dark:border-zinc-800 p-6 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-gray-900 dark:text-white font-sans flex items-center gap-2">
              <Ticket className="w-5 h-5 text-indigo-500" />
              <span>优惠券钱包</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {coupons.map(coupon => (
                <div 
                  key={coupon.id}
                  className="p-4 rounded-xl border border-dashed border-gray-200 dark:border-zinc-800 bg-gray-50/50 dark:bg-zinc-900/40 flex items-center justify-between"
                >
                  <div className="flex gap-4 items-center">
                    <div className="w-12 h-12 rounded-lg bg-indigo-50 dark:bg-zinc-800 flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-mono font-bold text-sm sm:text-base">
                      {coupon.value}
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-gray-800 dark:text-gray-200 font-sans">{coupon.name}</h4>
                      <p className="text-[10px] text-gray-400 mt-0.5 font-sans">{coupon.condition}</p>
                      <p className="text-[10px] text-gray-400 font-mono">有效期至: {coupon.expiry}</p>
                    </div>
                  </div>

                  <span className="text-[10px] font-mono text-indigo-600 dark:text-indigo-400 border border-indigo-600/20 px-2 py-0.5 rounded font-bold uppercase bg-white dark:bg-zinc-900">
                    {coupon.code}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right column (4 cols) - Settings, Account Security */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Account Settings Controls */}
          <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-gray-100 dark:border-zinc-800 p-6 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-gray-900 dark:text-white font-sans flex items-center gap-2">
              <Settings className="w-5 h-5 text-indigo-500" />
              <span>会员特权与设置</span>
            </h3>

            <div className="space-y-2.5 text-xs text-gray-600 dark:text-gray-300">
              <div className="p-3 bg-gray-50 dark:bg-zinc-950 rounded-xl border border-gray-150 dark:border-zinc-850 flex items-center justify-between">
                <span>实名认证状态</span>
                <span className="text-emerald-500 font-bold font-sans">已认证</span>
              </div>
              <div className="p-3 bg-gray-50 dark:bg-zinc-950 rounded-xl border border-gray-150 dark:border-zinc-850 flex items-center justify-between">
                <span>绑定手机</span>
                <span className="font-mono">138****0812</span>
              </div>
              <div className="p-3 bg-gray-50 dark:bg-zinc-950 rounded-xl border border-gray-150 dark:border-zinc-850 flex items-center justify-between">
                <span>会员等级有效期</span>
                <span className="font-mono text-gray-400">无限期可用</span>
              </div>
            </div>

            <button
              onClick={() => alert('已成功安全退出账户。')}
              className="mt-4 w-full py-2.5 rounded-xl border border-rose-200 dark:border-rose-950 hover:bg-rose-50 dark:hover:bg-rose-950/20 text-rose-600 dark:text-rose-400 font-bold text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              id="logout-btn"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>安全退出登录</span>
            </button>
          </div>

          {/* Historical Logs summary */}
          <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-gray-100 dark:border-zinc-800 p-6 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-gray-900 dark:text-white font-sans flex items-center gap-2">
              <History className="w-5 h-5 text-indigo-500" />
              <span>最近登录活动记录</span>
            </h3>

            <div className="space-y-3 font-mono text-[11px] text-gray-500 dark:text-gray-400">
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-bold text-gray-800 dark:text-gray-200">网页控制台登录 (香港边缘节点)</p>
                  <p className="text-[10px] mt-0.5">IP: 202.130.45.**</p>
                </div>
                <span>今天 15:32</span>
              </div>
              <div className="flex justify-between items-start pt-2.5 border-t border-gray-50 dark:border-zinc-850">
                <div>
                  <p className="font-bold text-gray-800 dark:text-gray-200">移动浏览器授权绑定 (上海)</p>
                  <p className="text-[10px] mt-0.5">IP: 101.231.14.**</p>
                </div>
                <span>昨天 11:15</span>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
