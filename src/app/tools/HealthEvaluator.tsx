import React, { useState } from 'react';
import { HeartPulse, Sparkles, Check } from 'lucide-react';

export default function HealthEvaluator() {
  const [race, setRace] = useState<string>('人类');
  const [age, setAge] = useState<string>('28');
  const [height, setHeight] = useState<string>('175');
  const [weight, setWeight] = useState<string>('70');
  const [dietType, setDietType] = useState<string>('营养均衡');
  const [sleepTime, setSleepTime] = useState<string>('9');
  const [sleepType, setSleepType] = useState<string>('规律早睡');
  const [exerciseStatus, setExerciseStatus] = useState<string>('适度运动 (每周2-3次)');
  const [injuryStatus, setInjuryStatus] = useState<string>('无负伤 (身体状态完好)');
  const [selfFeeling, setSelfFeeling] = useState<string>('');

  const [result, setResult] = useState<{
    score: number;
    rating: string;
    advice: string;
    colorClasses: { bg: string; text: string; border: string; circleBorder: string };
    metrics: { label: string; score: number; status: string }[];
  } | null>(null);

  const handleEvaluate = () => {
    // 1. Auto fill empty inputs with '0'
    let finalAge = age;
    let finalHeight = height;
    let finalWeight = weight;
    let finalSleepTime = sleepTime;

    if (!age || age.trim() === '') {
      finalAge = '0';
      setAge('0');
    }
    if (!height || height.trim() === '') {
      finalHeight = '0';
      setHeight('0');
    }
    if (!weight || weight.trim() === '') {
      finalWeight = '0';
      setWeight('0');
    }
    if (!sleepTime || sleepTime.trim() === '') {
      finalSleepTime = '0';
      setSleepTime('0');
    }

    const ageNum = Number(finalAge);
    const heightNum = Number(finalHeight);
    const weightNum = Number(finalWeight);
    const sleepHours = Number(finalSleepTime);

    // BMI calculation
    const hM = heightNum / 100;
    const bmi = hM > 0 ? (weightNum / (hM * hM)) : 0;

    // Category scores
    let bmiScore = 100;
    let bmiStatus = '理想';
    if (bmi <= 0) { bmiScore = 0; bmiStatus = '未录入'; }
    else if (bmi < 18.5) { bmiScore = 75; bmiStatus = '体重偏低'; }
    else if (bmi >= 18.5 && bmi < 24) { bmiScore = 100; bmiStatus = '理想区间'; }
    else if (bmi >= 24 && bmi < 28) { bmiScore = 80; bmiStatus = '轻微超重'; }
    else { bmiScore = 55; bmiStatus = '重度偏胖'; }

    // 2. Sleep scoring logic
    let sleepScore = 100;
    let sleepStatus = '良好睡眠';
    let sleepPenalty = 0;

    if (ageNum > 60) {
      if (sleepHours >= 7 && sleepHours <= 8) {
        sleepScore = 100;
        sleepStatus = '黄金睡眠 (老年)';
      } else {
        const diff = Math.abs(sleepHours - 7.5);
        sleepScore = Math.max(30, 100 - diff * 15);
        sleepStatus = sleepHours < 7 ? '老年睡眠偏少' : '老年睡眠偏多';
      }
    } else {
      // Under or equal to 60, strict age-based brackets:
      // - 20岁前10小时满分
      // - 20岁到50岁9小时满分
      // - 50岁到60岁8.5小时满分
      if (ageNum < 20) {
        if (Math.abs(sleepHours - 10) < 0.1) {
          sleepScore = 100;
          sleepStatus = '青少年黄金睡眠 (10小时满分)';
        } else {
          const diff = Math.abs(sleepHours - 10);
          sleepScore = Math.max(20, 100 - diff * 25);
          sleepStatus = sleepHours < 10 ? '青少年睡眠不足' : '青少年睡眠过量';
        }
      } else if (ageNum >= 20 && ageNum < 50) {
        if (Math.abs(sleepHours - 9) < 0.1) {
          sleepScore = 100;
          sleepStatus = '中青年黄金睡眠 (9小时满分)';
        } else {
          const diff = Math.abs(sleepHours - 9);
          sleepScore = Math.max(20, 100 - diff * 25);
          sleepStatus = sleepHours < 9 ? '中青年睡眠不足' : '中青年睡眠过量';
        }
      } else { // 50 to 60
        if (Math.abs(sleepHours - 8.5) < 0.1) {
          sleepScore = 100;
          sleepStatus = '中老年黄金睡眠 (8.5小时满分)';
        } else {
          const diff = Math.abs(sleepHours - 8.5);
          sleepScore = Math.max(20, 100 - diff * 25);
          sleepStatus = sleepHours < 8.5 ? '中老年睡眠不足' : '中老年睡眠过量';
        }
      }
    }

    // 增加睡眠不足、作息不规律扣分指数
    if (sleepHours > 0 && sleepHours < 6) {
      sleepPenalty += 20; // 睡眠极度不足
    }
    if (sleepType === '熬夜晚睡') {
      sleepPenalty += 15;
    } else if (sleepType === '作息混乱/昼夜颠倒') {
      sleepPenalty += 35;
    }
    sleepScore = Math.max(5, sleepScore - sleepPenalty);

    // Special Override: "如20岁或以下平均睡眠5小时作息极不规律(昼夜颠倒)直接变危险状态。"
    let forceDangerous = false;
    if (ageNum > 0 && ageNum <= 20 && sleepHours > 0 && sleepHours <= 5 && sleepType === '作息混乱/昼夜颠倒') {
      forceDangerous = true;
      sleepScore = 5;
    }

    let exerciseScore = 100;
    let exerciseStatusLabel = '健康';
    if (exerciseStatus === '系统抗阻与有氧 (每周4次+)') { exerciseScore = 100; exerciseStatusLabel = '极其活跃'; }
    else if (exerciseStatus === '适度运动 (每周2-3次)') { exerciseScore = 85; exerciseStatusLabel = '常规适度'; }
    else if (exerciseStatus === '偶尔活动') { exerciseScore = 65; exerciseStatusLabel = '偏向久坐'; }
    else { exerciseScore = 40; exerciseStatusLabel = '严重缺乏运动'; }

    let injuryScore = 100;
    let injuryStatusLabel = '无伤';
    if (injuryStatus === '无负伤 (身体状态完好)') { injuryScore = 100; injuryStatusLabel = '机体完好'; }
    else if (injuryStatus === '轻微劳损 (关节/肌肉酸痛)') { injuryScore = 85; injuryStatusLabel = '慢性肌肉疲劳'; }
    else if (injuryStatus === '关节或骨骼负伤康复中') { injuryScore = 60; injuryStatusLabel = '恢复期'; }
    else { injuryScore = 40; injuryStatusLabel = '行动轻度受限'; }

    let dietScore = 100;
    if (dietType === '营养均衡') dietScore = 100;
    else if (dietType === '高蛋白健身餐') dietScore = 95;
    else if (dietType === '纯素食') dietScore = 85;
    else if (dietType === '高盐高脂') dietScore = 65;
    else if (dietType === '高糖速食') dietScore = 45;

    // Weighted health score (Sleep weight is extremely high - 45%)
    let rawScore = (bmiScore * 0.15) + (sleepScore * 0.45) + (exerciseScore * 0.15) + (injuryScore * 0.15) + (dietScore * 0.10);
    let score = Math.round(rawScore);

    if (forceDangerous) {
      score = Math.min(score, 45); // Force score into "危险" range (35 to 48)
    }

    // Assign rating and corresponding CSS colors based on the new scale
    let rating = '良好';
    let advice = '';
    let colorClasses = { bg: 'bg-emerald-50 dark:bg-emerald-950/20', text: 'text-emerald-800 dark:text-emerald-300', border: 'border-emerald-200 dark:border-emerald-800/50', circleBorder: 'border-emerald-500' };

    if (score >= 92 && !forceDangerous) {
      rating = '非常健康';
      colorClasses = { bg: 'bg-emerald-50 dark:bg-emerald-950/20', text: 'text-emerald-800 dark:text-emerald-300', border: 'border-emerald-200 dark:border-emerald-800/50', circleBorder: 'border-emerald-600' };
      advice = '您的机体生物学平衡极佳！高权重睡眠规律度、营养和运动机能储备非常丰沛，生理自愈与代偿处于理想状态。建议继续维持。';
    } else if (score >= 82 && !forceDangerous) {
      rating = '健康';
      colorClasses = { bg: 'bg-green-50 dark:bg-green-950/20', text: 'text-green-800 dark:text-green-300', border: 'border-green-200 dark:border-green-800/50', circleBorder: 'border-green-500' };
      advice = '身体状况整体良好。代偿能力优秀，能从容应对日常工作与较高强度的体力负荷。继续保持高质量睡眠与均衡饮食。';
    } else if (score >= 72 && !forceDangerous) {
      rating = '亚健康';
      colorClasses = { bg: 'bg-lime-50 dark:bg-lime-950/10', text: 'text-lime-800 dark:text-lime-300', border: 'border-lime-200 dark:border-lime-800/50', circleBorder: 'border-lime-500' };
      advice = '已出现中度亚健康趋势。主要受累于偶发的睡眠赤字、熬夜及缺乏连贯性运动。建议重视睡眠质量，建立健康的睡前仪式。';
    } else if (score >= 60 && !forceDangerous) {
      rating = '不健康';
      colorClasses = { bg: 'bg-yellow-50 dark:bg-yellow-950/20', text: 'text-yellow-800 dark:text-yellow-300', border: 'border-yellow-200 dark:border-yellow-850', circleBorder: 'border-yellow-500' };
      advice = '身体机能评分欠佳。存在不规律熬夜、频繁缺乏锻炼等危害，免疫防御、器官耐受度和血液供氧处于低水平警戒状态。';
    } else if (score >= 48 && !forceDangerous) {
      rating = '虚弱';
      colorClasses = { bg: 'bg-amber-50 dark:bg-amber-950/20', text: 'text-amber-800 dark:text-amber-300', border: 'border-amber-200 dark:border-amber-850', circleBorder: 'border-amber-500' };
      advice = '您的身体处于极度虚弱状态。能量代谢亏空严重，肌肉机能流失。急需改善作息规律，避免熬夜，增加营养吸收。';
    } else if (score >= 35 || forceDangerous) {
      rating = '危险';
      colorClasses = { bg: 'bg-orange-50 dark:bg-orange-950/20', text: 'text-orange-800 dark:text-orange-300', border: 'border-orange-200 dark:border-orange-800/50', circleBorder: 'border-orange-500' };
      if (forceDangerous) {
        advice = '🔴 触发青少年生命高危状态！20岁以下极短睡眠（≤5小时）且伴随严重作息昼夜颠倒，会极度加重青少年心脑血管负荷并导致内分泌崩溃，情况极度危险。必须立即强制调整作息！';
      } else {
        advice = '警告：身体代偿机能接近极限。多重不良作息、缺乏活动与关节严重受累叠加，使您处于严重失调状态。';
      }
    } else if (score >= 20) {
      rating = '非常危险';
      colorClasses = { bg: 'bg-rose-50 dark:bg-rose-950/20', text: 'text-rose-800 dark:text-rose-300', border: 'border-rose-200 dark:border-rose-800/50', circleBorder: 'border-rose-600' };
      advice = '严重生理功能紊乱警告！心血管及中枢神经长期超载运转，器官老化加速，猝死风险与代谢系统病变风险急剧飙升。请立即寻求专业作息调理。';
    } else {
      rating = '生命危险！';
      colorClasses = { bg: 'bg-red-50 dark:bg-red-950/30', text: 'text-red-900 dark:text-red-300', border: 'border-red-200 dark:border-red-900/50', circleBorder: 'border-red-600' };
      advice = '🚨 极其危急：机体多项生化自愈系统全面崩溃。极度缺乏睡眠、极不规律的作息已经完全夺走了身体的修复可能，随时可能诱发生理骤停。必须立刻停止一切高负荷脑力或体力工作，绝对静养！';
    }

    if (selfFeeling.trim().length > 0) {
      advice += ` 结合您的自评（"${selfFeeling}"），请切勿用主观意志代偿客观肉体损耗，尽快补充深度恢复时间。`;
    }

    setResult({
      score,
      rating,
      advice,
      colorClasses,
      metrics: [
        { label: '体质质量 (BMI)', score: bmiScore, status: bmiStatus },
        { label: '睡眠时间与权重配比', score: sleepScore, status: sleepStatus },
        { label: '运动机能储备', score: exerciseScore, status: exerciseStatusLabel },
        { label: '身体关节负伤度', score: injuryScore, status: injuryStatusLabel },
      ],
    });
  };

  return (
    <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-gray-150 dark:border-zinc-800 p-6 sm:p-8 lg:p-10 space-y-8" id="health-evaluator-container">
      <div className="flex items-center justify-between pb-5 border-b border-gray-100 dark:border-zinc-800">
        <div className="flex items-center gap-3">
          <HeartPulse className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
          <h2 className="text-lg sm:text-xl md:text-2xl font-black text-gray-900 dark:text-white font-sans">
            无疾病非侵入式身体健康程度评估系统
          </h2>
        </div>
        <span className="text-xs font-mono font-bold bg-indigo-50 dark:bg-zinc-850 text-indigo-600 dark:text-indigo-400 px-3 py-1 rounded">
          NON_DISEASE_WELLNESS
        </span>
      </div>

      <div className="p-4 bg-amber-500/5 border border-amber-500/10 rounded-xl">
        <p className="text-xs sm:text-sm text-amber-600 dark:text-amber-400 font-bold font-sans leading-relaxed">
          📌 <strong>评估健康程度，不包含疾病：</strong>本算法仅用于评估亚健康、体能状况、日常生物钟与营养代偿等级，不用于诊断或排查任何临床医学疾病，请理性参考。所有输入框均可完全清空，计算时自动补0。
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        
        {/* Left Form column */}
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs sm:text-sm font-bold text-gray-600 dark:text-zinc-400 mb-1.5">种族</label>
              <select
                value={race}
                onChange={(e) => setRace(e.target.value)}
                className="w-full text-xs sm:text-sm font-sans px-3 py-2.5 bg-gray-50 dark:bg-zinc-950 border border-gray-150 dark:border-zinc-800 rounded-lg text-gray-700 dark:text-gray-300 focus:outline-none"
              >
                <option value="人类">人类 (Human)</option>
                <option value="其他">其他 / 未知生物形态</option>
              </select>
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-bold text-gray-600 dark:text-zinc-400 mb-1.5">年龄 (岁)</label>
              <input
                type="text"
                placeholder="未填写"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="w-full text-xs sm:text-sm font-mono px-3 py-2 bg-gray-50 dark:bg-zinc-950 border border-gray-150 dark:border-zinc-800 rounded-lg text-gray-800 dark:text-zinc-200 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-bold text-gray-600 dark:text-zinc-400 mb-1.5">身高 (cm)</label>
              <input
                type="text"
                placeholder="未填写"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                className="w-full text-xs sm:text-sm font-mono px-3 py-2 bg-gray-50 dark:bg-zinc-950 border border-gray-150 dark:border-zinc-800 rounded-lg text-gray-800 dark:text-zinc-200 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-bold text-gray-600 dark:text-zinc-400 mb-1.5">体重 (kg)</label>
              <input
                type="text"
                placeholder="未填写"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="w-full text-xs sm:text-sm font-mono px-3 py-2 bg-gray-50 dark:bg-zinc-950 border border-gray-150 dark:border-zinc-800 rounded-lg text-gray-800 dark:text-zinc-200 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs sm:text-sm font-bold text-gray-600 dark:text-zinc-400 mb-1.5">主要饮食类型</label>
              <select
                value={dietType}
                onChange={(e) => setDietType(e.target.value)}
                className="w-full text-xs sm:text-sm font-sans px-3 py-2.5 bg-gray-50 dark:bg-zinc-950 border border-gray-150 dark:border-zinc-800 rounded-lg text-gray-700 dark:text-gray-300 focus:outline-none"
              >
                <option value="营养均衡">🥩 营养均衡 (蔬菜肉类主食搭配得当)</option>
                <option value="高蛋白健身餐">🥚 高蛋白餐 (健身爱好者, 控碳控盐)</option>
                <option value="纯素食">🥦 纯素食餐 (不含肉蛋奶)</option>
                <option value="高盐高脂">🍟 高盐高脂传统餐 (重油盐, 肉类为主)</option>
                <option value="高糖速食">🍩 高糖速食餐 (外卖、甜点、快餐居多)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-bold text-gray-600 dark:text-zinc-400 mb-1.5">平均日睡眠总时间 (小时)</label>
              <input
                type="text"
                placeholder="例如: 8"
                value={sleepTime}
                onChange={(e) => setSleepTime(e.target.value)}
                className="w-full text-xs sm:text-sm font-mono px-3 py-2 bg-gray-50 dark:bg-zinc-950 border border-gray-150 dark:border-zinc-800 rounded-lg text-gray-800 dark:text-zinc-200 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs sm:text-sm font-bold text-gray-600 dark:text-zinc-400 mb-1.5">日常作息/睡眠类型</label>
              <select
                value={sleepType}
                onChange={(e) => setSleepType(e.target.value)}
                className="w-full text-xs sm:text-sm font-sans px-3 py-2.5 bg-gray-50 dark:bg-zinc-950 border border-gray-150 dark:border-zinc-800 rounded-lg text-gray-700 dark:text-gray-300 focus:outline-none"
              >
                <option value="规律早睡">🌅 规律作息 (规律早睡早起，基本不熬夜)</option>
                <option value="熬夜晚睡">🌃 熬夜晚睡 (夜猫子，熬夜晚起但固定时长)</option>
                <option value="作息混乱/昼夜颠倒">🌀 作息极不规律 (倒班或作息常态混乱)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-bold text-gray-600 dark:text-zinc-400 mb-1.5">机能运动状况</label>
              <select
                value={exerciseStatus}
                onChange={(e) => setExerciseStatus(e.target.value)}
                className="w-full text-xs sm:text-sm font-sans px-3 py-2.5 bg-gray-50 dark:bg-zinc-950 border border-gray-150 dark:border-zinc-800 rounded-lg text-gray-700 dark:text-gray-300 focus:outline-none"
              >
                <option value="系统抗阻与有氧 (每周4次+)">🔥 强健运动 (系统负重和心肺运动，每周4次以上)</option>
                <option value="适度运动 (每周2-3次)">💪 适度运动 (常规健身/跑步/球类，每周2-3次)</option>
                <option value="偶尔活动">🚶 偶尔活动 (以日常通勤，做简单家务散步为主)</option>
                <option value="极度缺乏运动">🛋️ 缺乏运动 (长期伏案久坐，无额外体育活动)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs sm:text-sm font-bold text-gray-600 dark:text-zinc-400 mb-1.5">负伤/疼痛情况</label>
            <select
              value={injuryStatus}
              onChange={(e) => setInjuryStatus(e.target.value)}
              className="w-full text-xs sm:text-sm font-sans px-3 py-2.5 bg-gray-50 dark:bg-zinc-950 border border-gray-150 dark:border-zinc-800 rounded-lg text-gray-700 dark:text-gray-300 focus:outline-none"
            >
              <option value="无负伤 (身体状态完好)">🟢 无负伤 (机体无显著劳损或疼痛，活动自如)</option>
              <option value="轻微劳损 (关节/肌肉酸痛)">🟡 轻微慢性劳损 (颈椎酸痛，腰部发僵，偶有肌腱劳损)</option>
              <option value="关节或骨骼负伤康复中">🟠 康复期 (关节扭伤、骨折或肌肉拉伤，正在进行复健)</option>
              <option value="急性拉伤/韧带受损 (行动受限)">🔴 急性损伤 (行动或某一方向发力受严重物理限制)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs sm:text-sm font-bold text-gray-600 dark:text-zinc-400 mb-1.5">自我感觉 (可选)</label>
            <textarea
              placeholder="请输入您当前的自评描述（可选）"
              value={selfFeeling}
              onChange={(e) => setSelfFeeling(e.target.value)}
              rows={2}
              className="w-full text-xs sm:text-sm font-sans px-3 py-2 bg-gray-50 dark:bg-zinc-950 border border-gray-150 dark:border-zinc-800 rounded-lg text-gray-800 dark:text-zinc-200 focus:outline-none"
            />
          </div>

          {/* Evaluate trigger button */}
          <button
            type="button"
            onClick={handleEvaluate}
            className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold rounded-xl tracking-wider transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
            id="evaluate-health-btn"
          >
            <Sparkles className="w-4 h-4" />
            <span>智能诊断并求解健康评分</span>
          </button>
        </div>

        {/* Right Status / Result column */}
        <div className="flex flex-col justify-center">
          {result ? (
            <div className={`border rounded-2xl p-6 sm:p-8 space-y-6 animate-fade-in ${result.colorClasses.bg} ${result.colorClasses.border}`}>
              <div className="flex items-center justify-between pb-3 border-b border-gray-200/50 dark:border-zinc-800">
                <span className="text-xs font-black tracking-widest font-mono uppercase">
                  HEALTH_DIAGNOSTICS
                </span>
                <span className={`text-xs sm:text-sm font-black flex items-center gap-1 bg-white/60 dark:bg-zinc-900/40 px-2.5 py-1 rounded-md ${result.colorClasses.text}`}>
                  <Check className="w-3.5 h-3.5" />
                  <span>评测计算已完成</span>
                </span>
              </div>

              {/* Huge health score badge */}
              <div className="text-center py-5 bg-white/60 dark:bg-zinc-900/40 rounded-2xl border border-gray-100 dark:border-zinc-800">
                <p className="text-xs sm:text-sm text-gray-500 font-bold uppercase tracking-wider">综合身体健康度评估评分</p>
                <div className="flex items-baseline justify-center gap-2 mt-2">
                  <span className={`text-5xl sm:text-6xl font-black font-mono ${result.colorClasses.text}`}>
                    {result.score}
                  </span>
                  <span className="text-sm text-gray-400 font-bold">/ 100 分</span>
                </div>
                <span className={`inline-block px-4 py-1 rounded-full font-black text-sm sm:text-base mt-3 border ${result.colorClasses.text} ${result.colorClasses.bg}`}>
                  健康评级: {result.rating}
                </span>
              </div>

              {/* Sub-item scores progress indicator */}
              <div className="space-y-4">
                <h4 className="text-xs sm:text-sm font-bold text-gray-500 uppercase tracking-wider">分项生理机能指标解构:</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {result.metrics.map((m, i) => (
                    <div key={i} className="bg-white/80 dark:bg-zinc-900/65 border border-gray-150 dark:border-zinc-850 p-4 rounded-xl">
                      <div className="flex justify-between items-center text-xs sm:text-sm mb-1.5">
                        <span className="text-gray-600 dark:text-zinc-300 font-bold">{m.label}</span>
                        <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">{m.score}分</span>
                      </div>
                      <div className="w-full bg-gray-100 dark:bg-zinc-950 h-2 rounded-full overflow-hidden">
                        <div 
                          className="bg-indigo-500 h-full rounded-full transition-all duration-500" 
                          style={{ width: `${m.score}%` }}
                        />
                      </div>
                      <span className="text-xs text-gray-400 dark:text-zinc-500 block mt-2">状态: {m.status}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Diagnostic deep evaluation advice */}
              <div className="bg-white/90 dark:bg-zinc-900/70 p-4 sm:p-5 border border-gray-100 dark:border-zinc-850 rounded-xl space-y-2">
                <span className="text-xs font-black tracking-wider text-indigo-500 uppercase block font-mono">
                  智能医理评测建议 & 亚健康改善指南:
                </span>
                <p className="text-sm sm:text-base text-gray-700 dark:text-zinc-300 leading-relaxed font-semibold">
                  {result.advice}
                </p>
              </div>

            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center py-20 text-center border-2 border-dashed border-gray-150 dark:border-zinc-800 rounded-2xl bg-gray-50/50 dark:bg-zinc-950/20 text-gray-400 p-6">
              <HeartPulse className="w-12 h-12 text-gray-300 dark:text-zinc-700 mb-4 animate-pulse" />
              <p className="text-sm sm:text-base font-black text-gray-600 dark:text-zinc-400">一键开启深度生物状态评估</p>
              <p className="text-xs sm:text-sm text-gray-400 dark:text-zinc-500 mt-2 max-w-sm leading-relaxed">
                填齐生理、饮食和运动睡眠维度。无需抽血体检，通过先进的代谢及作息损耗代偿理论，得出客观的身体健康等级反馈。
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
