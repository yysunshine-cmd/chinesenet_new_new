import React, { useState, useEffect } from 'react';
import { LayoutGrid, Scale, HeartPulse, Truck, Sprout, ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import BodyFatCalculator from './BodyFatCalculator';
import HealthEvaluator from './HealthEvaluator';
import VehicleCalculator from './VehicleCalculator';
import AgricultureCalculator from './AgricultureCalculator';

type ActiveView = 'dashboard' | 'bodyfat' | 'health' | 'vehicle' | 'agriculture';

export default function ToolsPage() {
  const [activeView, setActiveView] = useState<ActiveView>('dashboard');

  // Sync scroll on tab transitions
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeView]);

  const toolsList = [
    {
      id: 'bodyfat' as ActiveView,
      title: '体脂率计算器',
      subtitle: '生理指标与多维度生活摄入精确测算',
      desc: '输入身高、体重、年龄，并结合特定每日谷物/肉类/蔬果摄入比例及饮水习惯，精准计算出在不同运动量状态下的仿真体脂率百分比。',
      icon: <Scale className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />,
      tag: 'HEALTH_INDEX',
      badgeColor: 'bg-indigo-50 dark:bg-zinc-850 text-indigo-600 dark:text-indigo-400',
    },
    {
      id: 'health' as ActiveView,
      title: '身体健康程度评估',
      subtitle: '非侵入式综合代谢平衡与作息评估',
      desc: '“评估健康程度，不包含疾病” - 输入年龄、身高、体重、睡眠时间及类型、运动与负伤状况，智能评估您的亚健康指数，提供改善意见。',
      icon: <HeartPulse className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />,
      tag: 'WELLNESS_TEST',
      badgeColor: 'bg-emerald-50 dark:bg-zinc-850 text-emerald-600 dark:text-emerald-400',
    },
    {
      id: 'vehicle' as ActiveView,
      title: '车辆运输计算器',
      subtitle: '斜坡运输与滚动摩擦物理动力学求解',
      desc: '输入运载物体质量、坡度、路面性质与轮胎类型（木质车轮、钢制车轮、棉布轮胎、橡胶轮胎）以及运行距离，计算牵引所需千克力及累计能耗做功。',
      icon: <Truck className="w-6 h-6 text-amber-600 dark:text-amber-400" />,
      tag: 'PHYSICS_DRIVE',
      badgeColor: 'bg-amber-50 dark:bg-zinc-850 text-amber-600 dark:text-amber-400',
    },
    {
      id: 'agriculture' as ActiveView,
      title: '农业种植计算器',
      subtitle: '光温水土环境匹配与作物产量预估',
      desc: '选择作物、土壤种类，配置预计降雨量、降水频次或自然描述，并结合光照Lux强度、播种与周期温度，为您解算生态适配度与亩产量。',
      icon: <Sprout className="w-6 h-6 text-teal-600 dark:text-teal-400" />,
      tag: 'AGRI_PLANNING',
      badgeColor: 'bg-teal-50 dark:bg-zinc-850 text-teal-600 dark:text-teal-400',
    },
  ];

  const renderActiveTool = () => {
    switch (activeView) {
      case 'bodyfat':
        return <BodyFatCalculator />;
      case 'health':
        return <HealthEvaluator />;
      case 'vehicle':
        return <VehicleCalculator />;
      case 'agriculture':
        return <AgricultureCalculator />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50/50 dark:bg-zinc-950/60 pb-20 pt-10" id="tools-dashboard-view">
      
      {/* Page Header */}
      <div className="max-w-[1650px] mx-auto px-4 sm:px-6 md:px-8 mb-8 text-center sm:text-left space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white font-sans tracking-tight">
              实用智能计算与评估中心
            </h1>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 max-w-xl">
              探索精细度打磨的四大实用计算引擎：包含生理健康微调、亚健康评测、坡道阻力物理计算及农田作物生境适配，支持极速求解与数据对比。
            </p>
          </div>
          
          {/* Quick Tab Selectors */}
          <div className="flex flex-wrap gap-1.5 self-center sm:self-auto bg-gray-100 dark:bg-zinc-900 p-1 rounded-xl border border-gray-200/50 dark:border-zinc-800">
            <button
              onClick={() => setActiveView('dashboard')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1 ${activeView === 'dashboard' ? 'bg-white dark:bg-zinc-800 text-indigo-600 dark:text-indigo-400 shadow-sm' : 'text-gray-500 hover:text-gray-700 dark:text-zinc-400 dark:hover:text-zinc-200'}`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>控制面板</span>
            </button>
            {toolsList.map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveView(t.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1 ${activeView === t.id ? 'bg-white dark:bg-zinc-800 text-indigo-600 dark:text-indigo-400 shadow-sm' : 'text-gray-500 hover:text-gray-700 dark:text-zinc-400 dark:hover:text-zinc-200'}`}
              >
                {t.icon}
                <span className="hidden md:inline">{t.title}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-[1650px] mx-auto px-4 sm:px-6 md:px-8">
        {activeView === 'dashboard' ? (
          /* Dashboard Grid Layout (Bento style) */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in" id="bento-tools-overview">
            {toolsList.map((tool) => (
              <div 
                key={tool.id}
                onClick={() => setActiveView(tool.id)}
                className="group bg-white dark:bg-zinc-900 rounded-3xl border border-gray-150 dark:border-zinc-850 p-6 sm:p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col justify-between space-y-6"
                id={`bento-card-${tool.id}`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="p-3 bg-gray-50 dark:bg-zinc-800 rounded-2xl group-hover:bg-indigo-50 dark:group-hover:bg-zinc-800/80 transition-colors">
                      {tool.icon}
                    </div>
                    <span className={`text-[9px] font-mono font-black tracking-wider px-2 py-0.5 rounded ${tool.badgeColor}`}>
                      {tool.tag}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="text-lg font-extrabold text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                      {tool.title}
                    </h3>
                    <p className="text-xs text-gray-400 dark:text-zinc-500 font-bold">
                      {tool.subtitle}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-zinc-400 leading-relaxed pt-2">
                      {tool.desc}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-100 dark:border-zinc-800/60 flex items-center justify-between text-xs font-bold text-indigo-600 dark:text-indigo-400 group-hover:translate-x-1 transition-transform">
                  <span>立即打开此工具模块</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Selected Interactive Tool Container */
          <div className="space-y-6 animate-fade-in" id="active-tool-workspace">
            
            {/* Top Back Action */}
            <div className="flex items-center justify-between">
              <button
                onClick={() => setActiveView('dashboard')}
                className="flex items-center gap-1.5 text-xs font-bold text-gray-500 hover:text-indigo-600 dark:text-zinc-400 dark:hover:text-indigo-400 transition-colors cursor-pointer"
                id="back-to-dashboard-btn"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>返回主工具面板</span>
              </button>

              <div className="text-[10px] text-gray-400 font-mono">
                当前运行: <span className="font-bold text-indigo-500">{toolsList.find(t => t.id === activeView)?.title}</span>
              </div>
            </div>

            {/* Mounted Active Sub-component */}
            {renderActiveTool()}

          </div>
        )}
      </div>

    </div>
  );
}
