import React, { useState } from 'react';
import { Truck, Zap, Check } from 'lucide-react';

export default function VehicleCalculator() {
  const [payloadMass, setPayloadMass] = useState<string>('1000'); // in kg
  const [slopePercent, setSlopePercent] = useState<string>('3'); // in %
  const [roadCondition, setRoadCondition] = useState<string>('平整沥青路面');
  const [tireType, setTireType] = useState<string>('橡胶轮胎');
  const [distance, setDistance] = useState<string>('500'); // in meters

  const [result, setResult] = useState<{
    forceKgf: number;
    forceNewtons: number;
    cumulativeWorkKJ: number;
    cumulativeWorkKWh: number;
    horsePowerEquiv: number;
    manPowerEquiv: number;
    efficiencyRating: string;
  } | null>(null);

  const roadOptions = [
    '平整沥青路面',
    '压实硬质土路',
    '砂石碎石路面',
    '泥泞湿滑土路',
    '天然草地',
  ];

  const tireOptions = [
    '(无轮胎)木质车轮',
    '(无轮胎)钢制车轮',
    '棉布轮胎',
    '橡胶轮胎',
  ];

  const handleCalculate = () => {
    // 1. Auto-fill empty inputs with '0'
    let finalPayload = payloadMass;
    let finalSlope = slopePercent;
    let finalDist = distance;

    if (!payloadMass || payloadMass.trim() === '') {
      finalPayload = '0';
      setPayloadMass('0');
    }
    if (!slopePercent || slopePercent.trim() === '') {
      finalSlope = '0';
      setSlopePercent('0');
    }
    if (!distance || distance.trim() === '') {
      finalDist = '0';
      setDistance('0');
    }

    const payloadNum = Number(finalPayload);
    const slopeNum = Number(finalSlope);
    const distanceNum = Number(finalDist);

    // 2. Vehicle tare weight (assumed 200 kg)
    const tareWeight = 200;
    const totalMass = payloadNum + tareWeight;
    const g = 9.80665; // gravity m/s^2

    // 3. Slope in radians
    const theta = Math.atan(slopeNum / 100);

    // 4. Define rolling resistance coefficient f
    let f = 0.02; // default
    if (roadCondition === '平整沥青路面') {
      if (tireType === '橡胶轮胎') f = 0.015;
      else if (tireType === '棉布轮胎') f = 0.035;
      else if (tireType === '(无轮胎)钢制车轮') f = 0.005; // extremely low on smooth asphalt (like rails)
      else if (tireType === '(无轮胎)木质车轮') f = 0.045;
    } else if (roadCondition === '压实硬质土路') {
      if (tireType === '橡胶轮胎') f = 0.03;
      else if (tireType === '棉布轮胎') f = 0.055;
      else if (tireType === '(无轮胎)钢制车轮') f = 0.04;
      else if (tireType === '(无轮胎)木质车轮') f = 0.075;
    } else if (roadCondition === '砂石碎石路面') {
      if (tireType === '橡胶轮胎') f = 0.06;
      else if (tireType === '棉布轮胎') f = 0.09;
      else if (tireType === '(无轮胎)钢制车轮') f = 0.12;
      else if (tireType === '(无轮胎)木质车轮') f = 0.135;
    } else if (roadCondition === '泥泞湿滑土路') {
      if (tireType === '橡胶轮胎') f = 0.14;
      else if (tireType === '棉布轮胎') f = 0.18;
      else if (tireType === '(无轮胎)钢制车轮') f = 0.24;
      else if (tireType === '(无轮胎)木质车轮') f = 0.21;
    } else if (roadCondition === '天然草地') {
      if (tireType === '橡胶轮胎') f = 0.075;
      else if (tireType === '棉布轮胎') f = 0.11;
      else if (tireType === '(无轮胎)钢制车轮') f = 0.14;
      else if (tireType === '(无轮胎)木质车轮') f = 0.15;
    }

    // F_resistance = F_rolling + F_gravity
    // F_rolling = TotalMass * g * f * cos(theta)
    // F_gravity = TotalMass * g * sin(theta)
    const forceNewtons = totalMass * g * (f * Math.cos(theta) + Math.sin(theta));

    // Convert Newtons to Kilogram-Force (kgf)
    // 1 kgf = 9.80665 N
    let forceKgf = forceNewtons / g;

    if (forceKgf < 0) {
      forceKgf = 0; // clamped pulling force, but braking needed
    }

    // Cumulative Work (Joules) = Force (Newtons) * distance (meters)
    const workJoules = Math.max(0, forceNewtons * distanceNum);
    const cumulativeWorkKJ = workJoules / 1000;
    const cumulativeWorkKWh = workJoules / (3.6 * 1000000);

    // Equivalent horsepower and human labor forces
    // Sustainable horse pulls about 75 kgf
    // Strong labor (强壮劳力) can continuously pull 25 kgf (强壮劳力能持续做功25千克力)
    const manPowerEquiv = forceKgf > 0 ? Math.ceil(forceKgf / 25) : 0;
    const horsePowerEquiv = forceKgf > 0 ? parseFloat((forceKgf / 75).toFixed(1)) : 0;

    // Efficiency Rating depending on resistance coef
    let efficiencyRating = '优异';
    if (f < 0.02) efficiencyRating = '极致低摩擦级 (高效)';
    else if (f >= 0.02 && f < 0.07) efficiencyRating = '良好常规级';
    else if (f >= 0.07 && f < 0.15) efficiencyRating = '高能耗路况 (中效)';
    else efficiencyRating = '极端滞涩路况 (超低效)';

    setResult({
      forceKgf: parseFloat(forceKgf.toFixed(1)),
      forceNewtons: parseFloat(forceNewtons.toFixed(1)),
      cumulativeWorkKJ: parseFloat(cumulativeWorkKJ.toFixed(1)),
      cumulativeWorkKWh: parseFloat(cumulativeWorkKWh.toFixed(4)),
      manPowerEquiv,
      horsePowerEquiv,
      efficiencyRating,
    });
  };

  return (
    <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-gray-150 dark:border-zinc-800 p-6 sm:p-8 lg:p-10 space-y-8" id="vehicle-calc-container">
      <div className="flex items-center justify-between pb-5 border-b border-gray-100 dark:border-zinc-800">
        <div className="flex items-center gap-3">
          <Truck className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
          <h2 className="text-lg sm:text-xl md:text-2xl font-black text-gray-900 dark:text-white font-sans">
            车辆斜坡运输动力与能耗计算器
          </h2>
        </div>
        <span className="text-xs font-mono font-bold bg-indigo-50 dark:bg-zinc-850 text-indigo-600 dark:text-indigo-400 px-3 py-1 rounded">
          VEHICLE_MECHANICS_V1
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        
        {/* Left Form controls */}
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs sm:text-sm font-bold text-gray-600 dark:text-zinc-400 mb-1.5">运载物体净质量 (kg)</label>
              <input
                type="text"
                placeholder="请输入净重"
                value={payloadMass}
                onChange={(e) => setPayloadMass(e.target.value)}
                className="w-full text-xs sm:text-sm font-mono px-3 py-2.5 bg-gray-50 dark:bg-zinc-950 border border-gray-150 dark:border-zinc-800 rounded-lg text-gray-800 dark:text-zinc-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
              <span className="text-xs text-gray-400 mt-1.5 block font-medium">* 默认叠加车辆自重约 200 kg</span>
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-bold text-gray-600 dark:text-zinc-400 mb-1.5">道路坡度百分比 (%)</label>
              <input
                type="text"
                placeholder="例如: 3"
                value={slopePercent}
                onChange={(e) => setSlopePercent(e.target.value)}
                className="w-full text-xs sm:text-sm font-mono px-3 py-2.5 bg-gray-50 dark:bg-zinc-950 border border-gray-150 dark:border-zinc-800 rounded-lg text-gray-800 dark:text-zinc-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
              <span className="text-xs text-gray-400 mt-1.5 block font-medium">* 3% 代表前行每 100 米，海拔爬升 3 米</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs sm:text-sm font-bold text-gray-600 dark:text-zinc-400 mb-1.5">运输路面性质</label>
              <select
                value={roadCondition}
                onChange={(e) => setRoadCondition(e.target.value)}
                className="w-full text-xs sm:text-sm font-sans px-3 py-2.5 bg-gray-50 dark:bg-zinc-950 border border-gray-150 dark:border-zinc-800 rounded-lg text-gray-700 dark:text-gray-300 focus:outline-none"
              >
                {roadOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt === '平整沥青路面' ? '🛣️ ' : opt === '压实硬质土路' ? '🪵 ' : opt === '砂石碎石路面' ? '🪨 ' : opt === '泥泞湿滑土路' ? '💦 ' : '🌿 '}
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-bold text-gray-600 dark:text-zinc-400 mb-1.5">车辆配装车轮/轮胎类型</label>
              <select
                value={tireType}
                onChange={(e) => setTireType(e.target.value)}
                className="w-full text-xs sm:text-sm font-sans px-3 py-2.5 bg-gray-50 dark:bg-zinc-950 border border-gray-150 dark:border-zinc-800 rounded-lg text-gray-700 dark:text-gray-300 focus:outline-none"
              >
                {tireOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt.includes('木质') ? '🛞 木质车轮' : opt.includes('钢制') ? '⚙️ 钢制轨轮' : opt.includes('棉布') ? '🧶 棉布软胎' : '充气橡胶轮胎'}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs sm:text-sm font-bold text-gray-600 dark:text-zinc-400 mb-1.5">单次货物运输水平距离 (米)</label>
            <input
              type="text"
              placeholder="请输入运输距离"
              value={distance}
              onChange={(e) => setDistance(e.target.value)}
              className="w-full text-xs sm:text-sm font-mono px-3 py-2.5 bg-gray-50 dark:bg-zinc-950 border border-gray-150 dark:border-zinc-800 rounded-lg text-gray-800 dark:text-zinc-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>

          {/* Real-time slope interactive indicator illustration */}
          <div className="bg-gray-50 dark:bg-zinc-950 p-5 rounded-2xl border border-gray-150 dark:border-zinc-800 relative overflow-hidden h-28 flex items-end">
            <span className="absolute top-2 left-2 text-[10px] font-black tracking-wider text-gray-400 uppercase font-mono">
              地形坡度力学示意图
            </span>
            <div className="w-full h-1 bg-gray-200 dark:bg-zinc-800 absolute bottom-4 left-0"></div>
            <div 
              className="h-1 bg-indigo-500 absolute bottom-4 left-0 origin-left transition-transform duration-300"
              style={{ 
                width: '100%', 
                transform: `rotate(${-Math.atan(Number(slopePercent || '0') / 100) * (180 / Math.PI)}deg)` 
              }}
            >
              <div className="w-4 h-2 bg-indigo-600 rounded absolute left-1/2 -top-2.5 shadow-sm animate-pulse"></div>
            </div>
            
            <div className="absolute right-4 bottom-6 text-right">
              <span className="text-xs text-gray-400 block font-bold">实际计算斜角:</span>
              <span className="text-sm font-mono font-bold text-indigo-600 dark:text-indigo-400">
                {(Math.atan(Number(slopePercent || '0') / 100) * (180 / Math.PI)).toFixed(2)}°
              </span>
            </div>
          </div>

          {/* Trigger button */}
          <button
            type="button"
            onClick={handleCalculate}
            className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl text-sm tracking-wider transition-all shadow-md cursor-pointer flex items-center justify-center gap-2"
            id="calculate-vehicle-btn"
          >
            <Zap className="w-4 h-4 fill-current" />
            <span>开始求解所需动力与累计功率</span>
          </button>
        </div>

        {/* Right Output details column */}
        <div className="flex flex-col justify-center">
          {result ? (
            <div className="bg-indigo-50/20 dark:bg-zinc-950 border border-indigo-500/20 dark:border-zinc-800 rounded-2xl p-6 sm:p-8 space-y-6 animate-fade-in">
              <div className="flex items-center justify-between pb-3 border-b border-gray-100 dark:border-zinc-800 text-xs font-black tracking-widest text-indigo-600 dark:text-indigo-400 font-mono">
                <span>MECHANICAL_SOLVER_OUTPUT</span>
                <span className="text-indigo-600 dark:text-indigo-400 flex items-center gap-1 bg-indigo-500/10 px-2.5 py-1 rounded-md">
                  <Check className="w-3.5 h-3.5" />
                  <span>计算完成</span>
                </span>
              </div>

              {/* Required Force / 所需动力 */}
              <div className="bg-white dark:bg-zinc-900 border border-gray-150/60 dark:border-zinc-850 p-6 rounded-xl text-center shadow-xs">
                <span className="text-xs sm:text-sm text-gray-400 block font-bold uppercase tracking-wider">运载所需牵引力 / 动力 (千克力)</span>
                <p className="text-4xl sm:text-5xl md:text-6xl font-black font-mono text-indigo-600 dark:text-indigo-400 mt-2">
                  {result.forceKgf} <span className="text-lg font-sans font-black text-gray-400">千克力 (kgf)</span>
                </p>
                <span className="text-xs sm:text-sm text-gray-400 mt-2.5 block font-medium">
                  等效国际牛顿阻力值: <span className="font-mono font-bold text-gray-600 dark:text-zinc-300">{result.forceNewtons} N (牛顿)</span>
                </span>
              </div>

              {/* Cumulative work / 累计做功 */}
              <div className="grid grid-cols-2 gap-4 text-left">
                <div className="bg-white dark:bg-zinc-900 p-4 rounded-xl border border-gray-150/60 dark:border-zinc-850 shadow-xs">
                  <span className="text-xs text-gray-400 font-bold block">累计总做功 (千焦)</span>
                  <p className="text-lg sm:text-xl font-black font-mono text-gray-800 dark:text-zinc-200 mt-1">
                    {result.cumulativeWorkKJ} <span className="text-xs font-sans text-gray-400">kJ</span>
                  </p>
                  <span className="text-xs text-gray-400 font-semibold block mt-1">物理功耗标称值</span>
                </div>

                <div className="bg-white dark:bg-zinc-900 p-4 rounded-xl border border-gray-150/60 dark:border-zinc-850 shadow-xs">
                  <span className="text-xs text-gray-400 font-bold block">累计总电量能耗</span>
                  <p className="text-lg sm:text-xl font-black font-mono text-indigo-500 dark:text-indigo-400 mt-1">
                    {result.cumulativeWorkKWh} <span className="text-xs font-sans text-gray-400">kWh</span>
                  </p>
                  <span className="text-xs text-gray-400 font-semibold block mt-1">度电等效标称值</span>
                </div>
              </div>

              {/* Labor equivalent indices */}
              <div className="space-y-3">
                <h4 className="text-xs sm:text-sm font-bold text-gray-500 uppercase tracking-wider">持续动力运载资源估算 matching:</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-4 bg-white dark:bg-zinc-900 border border-gray-150 dark:border-zinc-850 rounded-xl flex items-center gap-3 shadow-xs">
                    <span className="text-2xl">👥</span>
                    <div>
                      <span className="text-xs text-gray-400 block font-bold">强壮人夫拉力 (持续25千克力)</span>
                      <span className="font-mono font-black text-gray-800 dark:text-zinc-200 text-sm sm:text-base">~ {result.manPowerEquiv} 劳力</span>
                      <span className="text-[10px] text-gray-400 ml-1 block">持续平稳拉动</span>
                    </div>
                  </div>

                  <div className="p-4 bg-white dark:bg-zinc-900 border border-gray-150 dark:border-zinc-850 rounded-xl flex items-center gap-3 shadow-xs">
                    <span className="text-2xl">🐎</span>
                    <div>
                      <span className="text-xs text-gray-400 block font-bold">标准马力牽引当量 (75千克力)</span>
                      <span className="font-mono font-black text-gray-800 dark:text-zinc-200 text-sm sm:text-base">~ {result.horsePowerEquiv} 匹马</span>
                      <span className="text-[10px] text-gray-400 ml-1 block">标准重役挽马</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Structural physics brief summary */}
              <div className="p-4 bg-white/90 dark:bg-zinc-900 border border-gray-100 dark:border-zinc-850 rounded-xl">
                <p className="text-xs sm:text-sm text-gray-700 dark:text-zinc-300 leading-relaxed font-semibold">
                  💡 <strong>阻力系数诊断与物理说明：</strong> 轮胎/路况匹配效率等级为 <strong>{result.efficiencyRating}</strong>。
                  在{roadCondition}下配置{tireType}。在陡峭坡度段，总牵引力将由重力分力主导，建议注意车辆刹车鼓过热与牵引绳索物理形变限度。
                </p>
              </div>

            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center py-20 text-center border-2 border-dashed border-gray-150 dark:border-zinc-800 rounded-2xl bg-gray-50/50 dark:bg-zinc-950/20 text-gray-400 p-6">
              <Truck className="w-12 h-12 text-gray-300 dark:text-zinc-700 mb-4 animate-bounce" />
              <p className="text-sm sm:text-base font-black text-gray-600 dark:text-zinc-400">等待力学运输参数输入</p>
              <p className="text-xs sm:text-sm text-gray-400 dark:text-zinc-500 mt-2 max-w-sm leading-relaxed">
                在左侧填齐载重、坡度、轮胎种类以及水平转运距离，物理模型引擎将实时求解牵引所需的千克力与多维度能耗总功。
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
