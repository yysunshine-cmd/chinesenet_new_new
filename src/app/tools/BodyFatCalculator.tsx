import React, { useState } from 'react';
import { Scale, Info, Sparkles, Plus, Trash2 } from 'lucide-react';

interface BeverageInput {
  id: string;
  type: string;
  volume: string; // clearable string volume (ml)
}

export default function BodyFatCalculator() {
  const [height, setHeight] = useState<string>('175');
  const [weight, setWeight] = useState<string>('70');
  const [age, setAge] = useState<string>('25');
  const [gender, setGender] = useState<'male' | 'female'>('male');
  
  // 饮食量描述
  const [dietAmount, setDietAmount] = useState<string>('正常');
  // 饮食总量数值输入框 (kcal)
  const [dietCalories, setDietCalories] = useState<string>('2000');
  
  // 食物每天摄入比例 (Grains, Meat, Vegetables, Fruits, Dairy - must equal 100%)
  const [grainRatio, setGrainRatio] = useState<number>(35);
  const [meatRatio, setMeatRatio] = useState<number>(25);
  const [vegRatio, setVegRatio] = useState<number>(20);
  const [fruitRatio, setFruitRatio] = useState<number>(10);
  const [dairyRatio, setDairyRatio] = useState<number>(10);

  // 饮品 & 饮用量 (Up to 3 drinks)
  const [beverages, setBeverages] = useState<BeverageInput[]>([
    { id: '1', type: '纯水', volume: '1500' },
    { id: '2', type: '含糖可乐', volume: '330' },
  ]);

  // 运动情况 (Exercise level)
  const [exercise, setExercise] = useState<string>('中度运动 (每周3-4次)');

  // Output states
  const [result, setResult] = useState<{
    bmi: number;
    bodyFat: number;
    category: string;
    advice: string;
    beverageCalories: number;
  } | null>(null);

  // Helper to add beverage
  const addBeverage = () => {
    if (beverages.length >= 3) return;
    const nextId = (beverages.length + 1).toString();
    setBeverages([...beverages, { id: nextId, type: '茶/无糖咖啡', volume: '500' }]);
  };

  // Helper to remove beverage
  const removeBeverage = (id: string) => {
    setBeverages(beverages.filter(b => b.id !== id));
  };

  // Helper to update beverage
  const updateBeverage = (id: string, field: 'type' | 'volume', value: any) => {
    setBeverages(beverages.map(b => b.id === id ? { ...b, [field]: value } : b));
  };

  // Handle diet preset clicks (write corresponding value into inputs)
  const handleDietPresetClick = (opt: string) => {
    setDietAmount(opt);
    if (opt === '节食') setDietCalories('1200');
    else if (opt === '偏少') setDietCalories('1600');
    else if (opt === '正常') setDietCalories('2000');
    else if (opt === '偏多') setDietCalories('2500');
    else if (opt === '过量') setDietCalories('3200');
  };

  const totalRatio = grainRatio + meatRatio + vegRatio + fruitRatio + dairyRatio;

  // Calculate Body Fat (Instantaneous, no loading spinner animation)
  const handleCalculate = () => {
    // 1. All empty inputs automatically filled with "0"
    let finalHeight = height;
    let finalWeight = weight;
    let finalAge = age;
    let finalDietCalories = dietCalories;

    if (!height || height.trim() === '') {
      finalHeight = '0';
      setHeight('0');
    }
    if (!weight || weight.trim() === '') {
      finalWeight = '0';
      setWeight('0');
    }
    if (!age || age.trim() === '') {
      finalAge = '0';
      setAge('0');
    }
    if (!dietCalories || dietCalories.trim() === '') {
      finalDietCalories = '0';
      setDietCalories('0');
    }

    const updatedBeverages = beverages.map(b => {
      if (!b.volume || b.volume.trim() === '') {
        return { ...b, volume: '0' };
      }
      return b;
    });
    setBeverages(updatedBeverages);

    const hNum = Number(finalHeight);
    const wNum = Number(finalWeight);
    const ageNum = Number(finalAge);
    const dietCalVal = Number(finalDietCalories);

    // 2. BMI calculation
    const hM = hNum / 100;
    const bmiValue = hM > 0 ? (wNum / (hM * hM)) : 0;

    // 3. Base Body Fat using Navy BMI formula
    let bf = gender === 'male' 
      ? (1.20 * bmiValue) + (0.23 * ageNum) - 16.2
      : (1.20 * bmiValue) + (0.23 * ageNum) - 5.4;

    // 4. Adjust for Diet Amount & Calories
    if (dietCalVal < 1400) bf -= 1.5;
    else if (dietCalVal >= 1400 && dietCalVal < 1850) bf -= 0.5;
    else if (dietCalVal >= 1850 && dietCalVal <= 2200) { /* normal */ }
    else if (dietCalVal > 2200 && dietCalVal <= 2800) bf += 1.0;
    else if (dietCalVal > 2800) bf += 2.5;

    // 5. Adjust for Diet Ratios
    const healthyRatioSum = vegRatio + fruitRatio; // Vegetables + fruits
    if (healthyRatioSum > 40) bf -= 1.2;
    else if (healthyRatioSum < 20) bf += 1.0;

    if (meatRatio > 40) bf += 1.5;
    if (grainRatio > 50) bf += 0.8;

    // 6. Adjust for Beverages
    let totalBeverageCal = 0;
    updatedBeverages.forEach(b => {
      let calPerMl = 0;
      if (b.type === '含糖可乐' || b.type === '奶茶') calPerMl = 0.45;
      else if (b.type === '果汁') calPerMl = 0.40;
      else if (b.type === '啤酒' || b.type === '红酒') calPerMl = 0.35;
      else if (b.type === '茶/无糖咖啡' || b.type === '纯水') calPerMl = 0.0;

      const cal = Number(b.volume) * calPerMl;
      totalBeverageCal += cal;
    });

    bf += (totalBeverageCal / 300) * 0.2;

    // 7. Adjust for Exercise
    if (exercise === '久坐无运动') bf += 1.8;
    else if (exercise === '轻度活跃 (每周1-2次)') bf += 0.5;
    else if (exercise === '中度运动 (每周3-4次)') bf -= 1.5;
    else if (exercise === '重度训练 (每周5次以上)') bf -= 3.0;

    // Clamp realistic boundaries
    const finalBF = Math.max(3, Math.min(50, parseFloat(bf.toFixed(1))));

    // Category assignment
    let category = '正常';
    let advice = '';
    if (gender === 'male') {
      if (finalBF < 6) { category = '基本脂肪偏低'; advice = '体脂偏低，注意摄入优质脂肪以维持正常的激素水平。'; }
      else if (finalBF >= 6 && finalBF < 14) { category = '运动员级别'; advice = '非常出色的体脂水平，肌肉线条极度分明。请继续保持当前高质量运动。'; }
      else if (finalBF >= 14 && finalBF < 18) { category = '理想健康'; advice = '处于非常理想且健康的体脂率范围，精力充沛，慢性疾病风险极低。'; }
      else if (finalBF >= 18 && finalBF < 25) { category = '普通偏高'; advice = '体脂略微偏高。建议在摄入比例中稍微减少高碳水和甜食，增加中等强度有氧。'; }
      else { category = '轻度肥胖'; advice = '处于肥胖等级。建议合理控制饮食热量，多补充蔬菜与膳食纤维，并开启系统的抗阻与有氧运动。'; }
    } else {
      if (finalBF < 14) { category = '基本脂肪偏低'; advice = '女性体脂过低，可能会影响生理周期与卵巢健康，建议适当增脂。'; }
      else if (finalBF >= 14 && finalBF < 21) { category = '运动员级别'; advice = '顶尖健美或运动员级别，体型紧致。注意合理安排经期前后的运动强度。'; }
      else if (finalBF >= 21 && finalBF < 25) { category = '理想健康'; advice = '处于女性最健康、受孕及代谢极佳的体脂率黄金区间，请继续保持。'; }
      else if (finalBF >= 25 && finalBF < 31) { category = '普通偏高'; advice = '体脂中度偏高。建议增加力量训练以提高基础代谢，控制含糖饮料摄入。'; }
      else { category = '轻度肥胖'; advice = '体脂率显著超出正常范围。建议优化一日三餐比例，控制夜间谷物及甜品摄入，配合规律快走或慢跑。'; }
    }

    setResult({
      bmi: parseFloat(bmiValue.toFixed(1)),
      bodyFat: finalBF,
      category,
      advice,
      beverageCalories: Math.round(totalBeverageCal),
    });
  };

  return (
    <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-gray-150 dark:border-zinc-800 p-6 sm:p-8 lg:p-10 space-y-8" id="body-fat-calc-container">
      <div className="flex items-center justify-between pb-5 border-b border-gray-100 dark:border-zinc-800">
        <div className="flex items-center gap-3">
          <Scale className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
          <h2 className="text-lg sm:text-xl md:text-2xl font-black text-gray-900 dark:text-white font-sans">
            体脂率极速计算与膳食评估引擎
          </h2>
        </div>
        <span className="text-xs font-mono font-bold bg-indigo-50 dark:bg-zinc-850 text-indigo-600 dark:text-indigo-400 px-3 py-1 rounded">
          NAVY_METHOD_V2
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        
        {/* Left column: Form inputs */}
        <div className="space-y-6">
          {/* Section 1: Basic Body Specs */}
          <div className="space-y-4">
            <h3 className="text-sm sm:text-base font-bold text-gray-800 dark:text-zinc-200 flex items-center gap-2">
              <span className="flex items-center justify-center w-5 h-5 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 text-xs font-mono">1</span>
              <span>基础生理参数 (可完全清空，计算时自动补0)</span>
            </h3>
            
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div>
                <label className="block text-xs sm:text-sm font-bold text-gray-600 dark:text-zinc-400 mb-1.5">性别</label>
                <div className="flex bg-gray-50 dark:bg-zinc-950 p-1 rounded-lg border border-gray-150 dark:border-zinc-800">
                  <button
                    type="button"
                    onClick={() => setGender('male')}
                    className={`flex-1 text-center py-2 rounded text-xs sm:text-sm font-bold transition-all cursor-pointer ${gender === 'male' ? 'bg-white dark:bg-zinc-800 text-indigo-600 dark:text-indigo-400 shadow-xs' : 'text-gray-500 hover:text-gray-700'}`}
                  >
                    男
                  </button>
                  <button
                    type="button"
                    onClick={() => setGender('female')}
                    className={`flex-1 text-center py-2 rounded text-xs sm:text-sm font-bold transition-all cursor-pointer ${gender === 'female' ? 'bg-white dark:bg-zinc-800 text-indigo-600 dark:text-indigo-400 shadow-xs' : 'text-gray-500 hover:text-gray-700'}`}
                  >
                    女
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-bold text-gray-600 dark:text-zinc-400 mb-1.5">身高 (cm)</label>
                <input
                  type="text"
                  placeholder="未填写"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  className="w-full text-xs sm:text-sm font-mono px-3 py-2 bg-gray-50 dark:bg-zinc-950 border border-gray-150 dark:border-zinc-800 rounded-lg text-gray-800 dark:text-zinc-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-bold text-gray-600 dark:text-zinc-400 mb-1.5">体重 (kg)</label>
                <input
                  type="text"
                  placeholder="未填写"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  className="w-full text-xs sm:text-sm font-mono px-3 py-2 bg-gray-50 dark:bg-zinc-950 border border-gray-150 dark:border-zinc-800 rounded-lg text-gray-800 dark:text-zinc-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-bold text-gray-600 dark:text-zinc-400 mb-1.5">年龄 (岁)</label>
                <input
                  type="text"
                  placeholder="未填写"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  className="w-full text-xs sm:text-sm font-mono px-3 py-2 bg-gray-50 dark:bg-zinc-950 border border-gray-150 dark:border-zinc-800 rounded-lg text-gray-800 dark:text-zinc-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Diet volume and Food Ratio */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm sm:text-base font-bold text-gray-800 dark:text-zinc-200 flex items-center gap-2">
                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 text-xs font-mono">2</span>
                <span>食物能量占比与饮食总量</span>
              </h3>
              <span className={`text-xs font-mono font-bold ${totalRatio === 100 ? 'text-emerald-500' : 'text-amber-500 animate-pulse'}`}>
                累计比例: {totalRatio}% {totalRatio === 100 ? '(已平衡)' : '(建议调整至100%)'}
              </span>
            </div>

            <div className="bg-gray-50 dark:bg-zinc-950/40 p-4 sm:p-5 rounded-2xl border border-gray-150 dark:border-zinc-800/80 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs sm:text-sm font-bold text-gray-600 dark:text-zinc-400 mb-1.5">饮食总量描述 (预设)</label>
                  <div className="grid grid-cols-5 gap-1">
                    {['节食', '偏少', '正常', '偏多', '过量'].map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => handleDietPresetClick(opt)}
                        className={`py-1.5 text-[10px] sm:text-xs rounded font-bold border transition-all cursor-pointer ${dietAmount === opt ? 'bg-indigo-600 border-indigo-600 text-white shadow-xs' : 'bg-white dark:bg-zinc-900 border-gray-200 dark:border-zinc-800 text-gray-600 dark:text-zinc-400 hover:bg-gray-100'}`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-bold text-gray-600 dark:text-zinc-400 mb-1.5">饮食总量输入框 (kcal/日) *</label>
                  <input
                    type="text"
                    placeholder="请输入或选择左侧描述"
                    value={dietCalories}
                    onChange={(e) => {
                      setDietCalories(e.target.value);
                      setDietAmount(''); // reset preset highlight on custom typing
                    }}
                    className="w-full text-xs sm:text-sm font-mono px-3 py-2 bg-white dark:bg-zinc-950 border border-gray-150 dark:border-zinc-800 rounded-lg text-gray-800 dark:text-zinc-200 focus:outline-none focus:ring-1 focus:ring-indigo-500 font-bold"
                  />
                </div>
              </div>

              {/* Sliders for Grains, Meat, Veg, Fruits, Dairy */}
              <div className="space-y-3 pt-2 border-t border-gray-200/50 dark:border-zinc-800">
                <span className="block text-xs sm:text-sm font-bold text-gray-500 dark:text-zinc-400">主要摄入配比结构调校:</span>
                {[
                  { label: '谷物其制品 (面/饭)', val: grainRatio, set: setGrainRatio, color: 'accent-amber-500' },
                  { label: '肉类及蛋奶 (蛋白质)', val: meatRatio, set: setMeatRatio, color: 'accent-rose-500' },
                  { label: '新鲜蔬菜摄入', val: vegRatio, set: setVegRatio, color: 'accent-emerald-500' },
                  { label: '新鲜水果摄入', val: fruitRatio, set: setFruitRatio, color: 'accent-teal-500' },
                  { label: '纯乳制品摄入', val: dairyRatio, set: setDairyRatio, color: 'accent-blue-500' }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-xs sm:text-sm">
                    <span className="w-32 text-gray-600 dark:text-zinc-300 font-sans font-medium">{item.label}</span>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={item.val}
                      onChange={(e) => item.set(Number(e.target.value))}
                      className={`flex-1 h-1.5 bg-gray-200 dark:bg-zinc-800 rounded-lg appearance-none cursor-pointer ${item.color}`}
                    />
                    <span className="w-12 text-right font-mono font-bold text-gray-800 dark:text-zinc-200">{item.val}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Section 3: Beverages and Volume */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm sm:text-base font-bold text-gray-800 dark:text-zinc-200 flex items-center gap-2">
                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 text-xs font-mono">3</span>
                <span>日常液体饮品摄入量 (可空，最长3项)</span>
              </h3>
              {beverages.length < 3 && (
                <button
                  type="button"
                  onClick={addBeverage}
                  className="text-xs text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 font-bold flex items-center gap-1 cursor-pointer bg-indigo-50 dark:bg-zinc-800 px-2.5 py-1 rounded-md"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>新增液体饮品</span>
                </button>
              )}
            </div>

            <div className="space-y-3">
              {beverages.map((bev, index) => (
                <div key={bev.id} className="flex items-center gap-3 bg-gray-50 dark:bg-zinc-950 p-3 rounded-xl border border-gray-150 dark:border-zinc-800">
                  <span className="text-xs font-mono font-bold text-gray-400 w-5">#{index+1}</span>
                  <select
                    value={bev.type}
                    onChange={(e) => updateBeverage(bev.id, 'type', e.target.value)}
                    className="text-xs sm:text-sm font-sans px-3 py-1.5 bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-md text-gray-700 dark:text-gray-300 focus:outline-none"
                  >
                    <option value="纯水">🥛 纯净水</option>
                    <option value="茶/无糖咖啡">☕ 茶 / 无糖黑咖啡</option>
                    <option value="含糖可乐">🥤 含糖汽水 / 可乐</option>
                    <option value="果汁">🍹 鲜榨/瓶装果汁</option>
                    <option value="奶茶">🧋 芝士奶茶 / 甜饮</option>
                    <option value="啤酒">🍺 麦芽啤酒</option>
                    <option value="红酒">🍷 精品红酒 / 洋酒</option>
                  </select>

                  <div className="flex-1 flex items-center gap-2 justify-end">
                    <input
                      type="text"
                      placeholder="ml数"
                      value={bev.volume}
                      onChange={(e) => updateBeverage(bev.id, 'volume', e.target.value)}
                      className="w-20 text-right text-xs sm:text-sm font-mono px-2 py-1 bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded text-gray-800 dark:text-zinc-200"
                    />
                    <span className="text-xs text-gray-400 font-mono">ml</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeBeverage(bev.id)}
                    className="p-1.5 hover:bg-rose-50 dark:hover:bg-rose-950/20 text-gray-400 hover:text-rose-500 rounded transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
              {beverages.length === 0 && (
                <div className="text-center py-5 bg-gray-50 dark:bg-zinc-950/20 rounded-xl border border-dashed border-gray-200 dark:border-zinc-800 text-xs text-gray-400">
                  未配置日常额外饮品摄入
                </div>
              )}
            </div>
          </div>

          {/* Section 4: Physical Exercise */}
          <div className="space-y-2">
            <label className="block text-xs sm:text-sm font-bold text-gray-600 dark:text-zinc-400">
              4. 每日肌肉/有氧负荷运动强度
            </label>
            <select
              value={exercise}
              onChange={(e) => setExercise(e.target.value)}
              className="w-full text-xs sm:text-sm font-sans px-3 py-2.5 bg-gray-50 dark:bg-zinc-950 border border-gray-150 dark:border-zinc-800 rounded-lg text-gray-700 dark:text-zinc-300 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            >
              <option value="久坐无运动">🛋️ 极少运动 (久坐不动，以脑力劳动为主)</option>
              <option value="轻度活跃 (每周1-2次)">🚶 轻度活跃 (每周1-2次散步、基础瑜伽、快走)</option>
              <option value="中度运动 (每周3-4次)">🏃 中度运动 (每周3-4次慢跑、羽毛球、有氧抗阻混合训练)</option>
              <option value="重度训练 (每周5次以上)">🏋️ 重度训练 (每周5次以上专业高负荷抗阻力量或耐力训练)</option>
            </select>
          </div>

          {/* Calculate button */}
          <button
            type="button"
            onClick={handleCalculate}
            className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl text-sm tracking-wider transition-all shadow-md cursor-pointer flex items-center justify-center gap-2"
            id="calculate-bodyfat-btn"
          >
            <Sparkles className="w-4 h-4" />
            <span>立即求解预估体脂率与代谢报告</span>
          </button>

        </div>

        {/* Right column: Interactive result gauge */}
        <div className="flex flex-col justify-center">
          {result ? (
            <div className="bg-indigo-50/40 dark:bg-zinc-950/60 border border-indigo-100/30 dark:border-zinc-800 rounded-2xl p-6 sm:p-8 space-y-8 text-center animate-fade-in relative overflow-hidden">
              <div className="absolute top-0 right-0 p-3">
                <span className="text-[10px] font-black tracking-widest text-indigo-400 dark:text-zinc-600 uppercase font-mono">
                  DIAGNOSTIC_MATCH
                </span>
              </div>

              {/* Huge circular BF gauge display */}
              <div className="relative w-48 h-48 mx-auto flex items-center justify-center bg-white dark:bg-zinc-900 rounded-full shadow-xl border-4 border-indigo-500/10">
                <div className="absolute inset-2.5 border border-dashed border-gray-200 dark:border-zinc-800 rounded-full"></div>
                <div className="space-y-1">
                  <span className="text-xs text-gray-400 uppercase tracking-wider font-bold">预估体脂率</span>
                  <p className="text-4xl sm:text-5xl font-black font-mono text-indigo-600 dark:text-indigo-400">
                    {result.bodyFat}%
                  </p>
                  <span className="inline-block px-3 py-1 rounded bg-indigo-100 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 text-xs sm:text-sm font-black">
                    {result.category}
                  </span>
                </div>
              </div>

              {/* Technical metrics breakdown */}
              <div className="grid grid-cols-2 gap-4 text-left">
                <div className="bg-white dark:bg-zinc-900 p-4 rounded-xl border border-gray-150 dark:border-zinc-850">
                  <span className="text-xs text-gray-400 font-bold block">BMI 身体质量指数</span>
                  <p className="text-lg sm:text-xl font-black font-mono text-gray-800 dark:text-zinc-200 mt-0.5">{result.bmi}</p>
                  <span className="text-xs text-gray-500 dark:text-zinc-400 mt-1 block">
                    {result.bmi < 18.5 ? '体重过轻' : result.bmi < 24 ? '正常范围' : result.bmi < 28 ? '超重风险' : '重度偏胖'}
                  </span>
                </div>

                <div className="bg-white dark:bg-zinc-900 p-4 rounded-xl border border-gray-150 dark:border-zinc-850">
                  <span className="text-xs text-gray-400 font-bold block">每日饮品热量估算</span>
                  <p className="text-lg sm:text-xl font-black font-mono text-indigo-500 dark:text-indigo-400 mt-0.5">{result.beverageCalories} kcal</p>
                  <span className="text-xs text-gray-500 dark:text-zinc-400 mt-1 block">来自配方液态糖分</span>
                </div>
              </div>

              {/* Smart doctor text advice */}
              <div className="p-4 sm:p-5 bg-white dark:bg-zinc-900/60 border border-gray-200 dark:border-zinc-850 rounded-xl text-left space-y-2">
                <div className="flex items-start gap-3">
                  <Info className="w-5 h-5 text-indigo-500 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <h4 className="text-xs sm:text-sm font-black text-gray-800 dark:text-zinc-200">健康优化建议 & 营养师评估:</h4>
                    <p className="text-sm sm:text-base text-gray-600 dark:text-zinc-300 leading-relaxed font-medium">
                      {result.advice}
                    </p>
                  </div>
                </div>
              </div>

              <p className="text-xs text-gray-400 dark:text-zinc-500 font-mono text-center leading-relaxed">
                * 本测算根据美国海军体脂公式与生活摄入量微调所得，非临床双能X射线(DEXA)吸收仪测定，数据仅供日常健身及健康参考。
              </p>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center py-20 text-center border-2 border-dashed border-gray-150 dark:border-zinc-800 rounded-2xl bg-gray-50/50 dark:bg-zinc-950/20 text-gray-400 p-6">
              <Scale className="w-12 h-12 text-gray-300 dark:text-zinc-700 mb-4" />
              <p className="text-sm sm:text-base font-black text-gray-600 dark:text-zinc-400">等待输入生理与膳食参数</p>
              <p className="text-xs sm:text-sm text-gray-400 dark:text-zinc-500 mt-2 max-w-sm leading-relaxed">
                在左侧配置您的性别、身高、体重、每天饮食总能量及液体摄入习惯，点击计算，将瞬间求解身体状态。
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

