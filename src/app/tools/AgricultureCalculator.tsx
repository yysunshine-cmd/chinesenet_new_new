import React, { useState } from 'react';
import { Sprout, Sparkles, Check } from 'lucide-react';

export default function AgricultureCalculator() {
  const [crop, setCrop] = useState<string>('小麦');
  const [soil, setSoil] = useState<string>('壤土');
  const [climate, setClimate] = useState<string>('温带'); // Optional
  
  // Rainfall inputs
  const [rainfall, setRainfall] = useState<string>('550');
  const [rainfallFreq, setRainfallFreq] = useState<string>('8');
  const [rainfallDesc, setRainfallDesc] = useState<string>('雨热同期分配好');

  // Light inputs
  const [lightIntensity, setLightIntensity] = useState<string>('6500'); // Lux
  const [lightDesc, setLightDesc] = useState<string>('光照充足');

  // Temperature inputs
  const [plantingTemp, setPlantingTemp] = useState<string>('15');
  const [avgTemp, setAvgTemp] = useState<string>('20');

  const [result, setResult] = useState<{
    suitability: number;
    yieldEstimate: number; // kg per mu
    diagnostics: string[];
    suggestions: string[];
    yieldGrade: string;
  } | null>(null);

  const handleCalculate = () => {
    // 1. Auto-fill empty inputs with '0'
    let finalRainfall = rainfall;
    let finalFreq = rainfallFreq;
    let finalLight = lightIntensity;
    let finalPlantingTemp = plantingTemp;
    let finalAvgTemp = avgTemp;

    if (!rainfall || rainfall.trim() === '') {
      finalRainfall = '0';
      setRainfall('0');
    }
    if (!rainfallFreq || rainfallFreq.trim() === '') {
      finalFreq = '0';
      setRainfallFreq('0');
    }
    if (!lightIntensity || lightIntensity.trim() === '') {
      finalLight = '0';
      setLightIntensity('0');
    }
    if (!plantingTemp || plantingTemp.trim() === '') {
      finalPlantingTemp = '0';
      setPlantingTemp('0');
    }
    if (!avgTemp || avgTemp.trim() === '') {
      finalAvgTemp = '0';
      setAvgTemp('0');
    }

    const rainVal = Number(finalRainfall);
    const rainFreqVal = Number(finalFreq);
    const plantT = Number(finalPlantingTemp);
    const growT = Number(finalAvgTemp);
    const lightLux = Number(finalLight);

    // Agronomy database profiles
    interface CropProfile {
      baseYield: number; // kg per mu
      optPlantTemp: [number, number]; // optimal planting temp
      optGrowTemp: [number, number]; // optimal growth avg temp
      optRainfall: [number, number]; // optimal annual/seasonal rainfall
      bestSoils: string[];
      lightDemand: string; // "high" | "moderate" | "low"
    }

    const profiles: Record<string, CropProfile> = {
      '水稻': {
        baseYield: 620,
        optPlantTemp: [20, 28],
        optGrowTemp: [24, 33],
        optRainfall: [1000, 1800],
        bestSoils: ['黏质土', '壤土'],
        lightDemand: 'moderate',
      },
      '小麦': {
        baseYield: 450,
        optPlantTemp: [8, 16],
        optGrowTemp: [12, 22],
        optRainfall: [400, 750],
        bestSoils: ['壤土'],
        lightDemand: 'high',
      },
      '玉米': {
        baseYield: 580,
        optPlantTemp: [14, 22],
        optGrowTemp: [20, 28],
        optRainfall: [500, 900],
        bestSoils: ['壤土', '沙质土'],
        lightDemand: 'high',
      },
      '大豆': {
        baseYield: 190,
        optPlantTemp: [12, 20],
        optGrowTemp: [18, 26],
        optRainfall: [450, 800],
        bestSoils: ['壤土'],
        lightDemand: 'moderate',
      },
      '马铃薯': {
        baseYield: 2200,
        optPlantTemp: [7, 14],
        optGrowTemp: [14, 21],
        optRainfall: [350, 600],
        bestSoils: ['沙质土', '壤土'],
        lightDemand: 'high',
      },
      '棉花': {
        baseYield: 110,
        optPlantTemp: [15, 23],
        optGrowTemp: [22, 30],
        optRainfall: [350, 650],
        bestSoils: ['沙质土', '壤土'],
        lightDemand: 'high',
      }
    };

    const prof = profiles[crop] || profiles['小麦'];

    let tempScore = 100;
    let soilScore = 100;
    let rainScore = 100;
    let lightScore = 100;
    const diagnostics: string[] = [];
    const suggestions: string[] = [];

    // 1. Temp assessment
    if (plantT < prof.optPlantTemp[0]) {
      const diff = prof.optPlantTemp[0] - plantT;
      tempScore -= diff * 8;
      diagnostics.push(`⚠️ 种植播种时气温 (${plantT}°C) 偏低于该作物最适区 (${prof.optPlantTemp[0]}°C)，会导致发芽迟缓、烂种。`);
      suggestions.push('建议覆膜保温、或推迟播种期以待地温回升。');
    } else if (plantT > prof.optPlantTemp[1]) {
      const diff = plantT - prof.optPlantTemp[1];
      tempScore -= diff * 5;
      diagnostics.push(`⚠️ 播种时地温 (${plantT}°C) 偏高，可能导致幼苗过快消耗胚乳养分、出现徒长。`);
    }

    if (growT < prof.optGrowTemp[0]) {
      const diff = prof.optGrowTemp[0] - growT;
      tempScore -= diff * 6;
      diagnostics.push(`⚠️ 生长发育期均温 (${growT}°C) 低于理想均温下限 (${prof.optGrowTemp[0]}°C)，干物质积累率受限。`);
      suggestions.push('可适当施加磷钾肥提高植物抗寒力，必要时采用大棚保温。');
    } else if (growT > prof.optGrowTemp[1]) {
      const diff = growT - prof.optGrowTemp[1];
      tempScore -= diff * 6;
      diagnostics.push(`⚠️ 发育期均温 (${growT}°C) 超过耐热阈值 (${prof.optGrowTemp[1]}°C)，可能引发蒸腾过盛、结实率降低。`);
      suggestions.push('建议在干热期增加灌溉频次以实现水分蒸腾物理降温。');
    }

    // 2. Soil assessment
    if (prof.bestSoils.includes(soil)) {
      soilScore = 100;
    } else {
      if (soil === '盐碱地') {
        soilScore = 25;
        diagnostics.push(`❌ 土壤类型为“盐碱地”，对大部分常规作物具有高度渗透胁迫、根系吸水极其困难。`);
        suggestions.push('种植前必须实施压盐洗盐工程、增施石膏或有机肥进行土壤改良。');
      } else if (soil === '沙质土') {
        soilScore = 60;
        diagnostics.push(`⚠️ 沙质土壤漏水漏肥严重，针对“${crop}”保水保肥力明显不足。`);
        suggestions.push('建议少施多次、配施有机缓释肥以提升地力保水率。');
      } else if (soil === '黏质土') {
        soilScore = 55;
        diagnostics.push(`⚠️ 黏质土壤通气性较差，若降水偏多极易造成根系窒息缺氧。`);
        suggestions.push('建议精细翻耕，作高畦种植，做好田间清沟排水。');
      }
    }

    // 3. Rain assessment
    if (rainVal > 0) {
      if (rainVal < prof.optRainfall[0]) {
        const shortage = prof.optRainfall[0] - rainVal;
        rainScore -= (shortage / prof.optRainfall[0]) * 50;
        diagnostics.push(`⚠️ 预期降雨量 (${rainVal}mm) 显著低于丰产需求下限 (${prof.optRainfall[0]}mm)，水分亏缺风险高。`);
        suggestions.push('建议配合铺设滴灌或喷灌系统，或种植抗旱品种。');
      } else if (rainVal > prof.optRainfall[1]) {
        const excess = rainVal - prof.optRainfall[1];
        rainScore -= (excess / prof.optRainfall[1]) * 35;
        diagnostics.push(`⚠️ 预测降水量 (${rainVal}mm) 高于适宜区，易发生渍涝并诱发真菌性叶部病害。`);
        suggestions.push('建立完善的田间排水渠，并提前配好防涝多菌灵制剂。');
      }
    } else {
      // 0 rainfall means extreme drought
      rainScore = 15;
      diagnostics.push('❌ 降雨量测得为0mm，属于极端重度干旱缺水地段，不建立人工灌溉则作物完全无法存活。');
    }

    // Rainfall Description modifier
    if (rainfallDesc) {
      if (rainfallDesc === '集中季节性暴雨') {
        rainScore = Math.max(10, rainScore - 15);
        diagnostics.push('⚠️ 降雨结构为集中暴雨，短期易涝，中长期易旱。');
      } else if (rainfallDesc === '干旱少雨偏干燥') {
        rainScore = Math.max(10, rainScore - 25);
      } else if (rainfallDesc === '雨热同期分配好') {
        rainScore = Math.min(100, rainScore + 10);
      }
    }

    // 4. Light assessment
    if (lightLux > 0) {
      if (prof.lightDemand === 'high' && lightLux < 5000) {
        lightScore -= 30;
        diagnostics.push('⚠️ 光照强度低于 5000 Lux，对于喜光作物可能会导致光合作用效率偏低。');
      }
    }
    if (lightDesc) {
      if (lightDesc === '阴暗潮湿' || lightDesc === '荫蔽缺光') {
        lightScore = Math.max(10, lightScore - 35);
        diagnostics.push('⚠️ 模糊光照描述为荫蔽缺光，易引发作物返青期延迟与空秕粒增多。');
      } else if (lightDesc === '光照充足') {
        lightScore = Math.min(100, lightScore + 5);
      }
    }

    // 5. Total Suitability calculation (weighted)
    tempScore = Math.max(10, Math.min(100, tempScore));
    soilScore = Math.max(10, Math.min(100, soilScore));
    rainScore = Math.max(10, Math.min(100, rainScore));
    lightScore = Math.max(10, Math.min(100, lightScore));

    const suitability = Math.round(
      (tempScore * 0.35) + (soilScore * 0.25) + (rainScore * 0.25) + (lightScore * 0.15)
    );

    // Crop yield modifier based on climate zone matching
    let climateBonus = 1.0;
    if (climate === '热带' && ['水稻'].includes(crop)) climateBonus = 1.1;
    else if (climate === '温带' && ['小麦', '马铃薯'].includes(crop)) climateBonus = 1.05;
    else if (climate === '寒带' && ['水稻', '棉花'].includes(crop)) {
      climateBonus = 0.5; // very poor match
      diagnostics.push('⚠️ 气候带为寒带，该作物易遭受早霜和晚霜冻害，极其不推荐露天大田栽培。');
    }

    // Final Yield calculation in kg per mu
    const yieldEstimate = Math.round(prof.baseYield * (suitability / 100) * climateBonus);

    // Yield Grade assessment
    let yieldGrade = '中等常规年景';
    if (suitability >= 85) yieldGrade = '丰产丰收年景 🌾';
    else if (suitability >= 65 && suitability < 85) yieldGrade = '平稳平产品质';
    else if (suitability >= 45 && suitability < 65) yieldGrade = '轻微歉收年景';
    else yieldGrade = '严重歉收/绝收预警 ❌';

    if (diagnostics.length === 0) {
      diagnostics.push('🟢 各项气象、水分及土壤肥力完全匹配！处于绝佳的天然生长适宜区，无明显生态限制因子。');
    }
    if (suggestions.length === 0) {
      suggestions.push('常规田间管护即可，注意监测成熟期倒伏与收获期天气状况。');
    }

    setResult({
      suitability,
      yieldEstimate,
      diagnostics,
      suggestions,
      yieldGrade,
    });
  };

  return (
    <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-gray-150 dark:border-zinc-800 p-6 sm:p-8 lg:p-10 space-y-8" id="agriculture-calc-container">
      <div className="flex items-center justify-between pb-5 border-b border-gray-100 dark:border-zinc-800">
        <div className="flex items-center gap-3">
          <Sprout className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
          <h2 className="text-lg sm:text-xl md:text-2xl font-black text-gray-900 dark:text-white font-sans">
            农业生态种植适宜性与产量演算系统
          </h2>
        </div>
        <span className="text-xs font-mono font-bold bg-indigo-50 dark:bg-zinc-850 text-indigo-600 dark:text-indigo-400 px-3 py-1 rounded">
          AGRI_ECO_MODEL
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        
        {/* Left Form Input fields */}
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs sm:text-sm font-bold text-gray-600 dark:text-zinc-400 mb-1.5">作物种类</label>
              <select
                value={crop}
                onChange={(e) => setCrop(e.target.value)}
                className="w-full text-xs sm:text-sm font-sans px-3 py-2.5 bg-gray-50 dark:bg-zinc-950 border border-gray-150 dark:border-zinc-800 rounded-lg text-gray-700 dark:text-gray-300 focus:outline-none"
              >
                <option value="水稻">🌾 水稻 (Oryza sativa)</option>
                <option value="小麦">🌾 小麦 (Triticum aestivum)</option>
                <option value="玉米">🌽 玉米 (Zea mays)</option>
                <option value="大豆">🫘 大豆 (Glycine max)</option>
                <option value="马铃薯">🥔 马铃薯 (Solanum tuberosum)</option>
                <option value="棉花">🌱 棉花 (Gossypium)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-bold text-gray-600 dark:text-zinc-400 mb-1.5">土壤类型</label>
              <select
                value={soil}
                onChange={(e) => setSoil(e.target.value)}
                className="w-full text-xs sm:text-sm font-sans px-3 py-2.5 bg-gray-50 dark:bg-zinc-950 border border-gray-150 dark:border-zinc-800 rounded-lg text-gray-700 dark:text-gray-300 focus:outline-none"
              >
                <option value="壤土">🟫 壤土 (最理想，保水保肥)</option>
                <option value="沙质土">🟡 沙质土 (排水强，保肥弱)</option>
                <option value="黏质土">🪨 黏质土 (通透差，易积水)</option>
                <option value="盐碱地">⚪ 盐碱地 (重金属盐危害大)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-bold text-gray-600 dark:text-zinc-400 mb-1.5">气候带 (可选)</label>
              <select
                value={climate}
                onChange={(e) => setClimate(e.target.value)}
                className="w-full text-xs sm:text-sm font-sans px-3 py-2.5 bg-gray-50 dark:bg-zinc-950 border border-gray-150 dark:border-zinc-800 rounded-lg text-gray-700 dark:text-gray-300 focus:outline-none"
              >
                <option value="未选择">未选择/默认大区</option>
                <option value="热带">热带 (Tropical)</option>
                <option value="亚热带">亚热带 (Subtropical)</option>
                <option value="温带">温带 (Temperate)</option>
                <option value="寒带">寒带 (Frigid)</option>
              </select>
            </div>
          </div>

          {/* Moisture and Rainfall validation box */}
          <div className="bg-gray-50 dark:bg-zinc-950 p-5 rounded-2xl border border-gray-150 dark:border-zinc-800 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black tracking-wider text-gray-500 uppercase font-mono">
                田间水分输入指标组
              </span>
              <span className="text-xs text-indigo-500 font-bold">
                * 降雨量和降雨频次-描述 均可填写，若空缺计算时自补 "0"
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs sm:text-sm font-bold text-gray-600 dark:text-zinc-400 mb-1.5">预期生长季降雨量 (mm)</label>
                <input
                  type="text"
                  placeholder="例如: 650"
                  value={rainfall}
                  onChange={(e) => setRainfall(e.target.value)}
                  className="w-full text-xs sm:text-sm font-mono px-3 py-2 bg-white dark:bg-zinc-900 border border-gray-150 dark:border-zinc-800 rounded-lg text-gray-800 dark:text-zinc-200 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-bold text-gray-600 dark:text-zinc-400 mb-1.5">月均降雨频次 (天)</label>
                <input
                  type="text"
                  placeholder="例如: 9"
                  value={rainfallFreq}
                  onChange={(e) => setRainfallFreq(e.target.value)}
                  className="w-full text-xs sm:text-sm font-mono px-3 py-2 bg-white dark:bg-zinc-900 border border-gray-150 dark:border-zinc-800 rounded-lg text-gray-800 dark:text-zinc-200 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-bold text-gray-600 dark:text-zinc-400 mb-1.5">自然降雨趋势及分配描述</label>
              <select
                value={rainfallDesc}
                onChange={(e) => setRainfallDesc(e.target.value)}
                className="w-full text-xs sm:text-sm font-sans px-3 py-2 bg-white dark:bg-zinc-900 border border-gray-150 dark:border-zinc-800 rounded-lg text-gray-700 dark:text-gray-300 focus:outline-none"
              >
                <option value="">--未选择/未描述降雨--</option>
                <option value="雨热同期分配好">🌧️ 雨热同期，降水丰沛且分配非常均匀</option>
                <option value="小雨连绵且均匀">🌦️ 阶段性细雨缠绵，空气潮湿积水少</option>
                <option value="集中季节性暴雨">⛈️ 暴雨突发性极强，其余时间干燥</option>
                <option value="干旱少雨偏干燥">☀️ 旱气严重，常年缺乏降水量</option>
              </select>
            </div>
          </div>

          {/* Light Intensity box */}
          <div className="bg-gray-50 dark:bg-zinc-950 p-5 rounded-2xl border border-gray-150 dark:border-zinc-800 space-y-4">
            <span className="text-xs font-black tracking-wider text-gray-500 uppercase font-mono block">
              自然光照饱和度及强度
            </span>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs sm:text-sm font-bold text-gray-600 dark:text-zinc-400 mb-1.5">光照平均强度 (Lux)</label>
                <input
                  type="text"
                  placeholder="例如: 6000"
                  value={lightIntensity}
                  onChange={(e) => setLightIntensity(e.target.value)}
                  className="w-full text-xs sm:text-sm font-mono px-3 py-2 bg-white dark:bg-zinc-900 border border-gray-150 dark:border-zinc-800 rounded-lg text-gray-800 dark:text-zinc-200 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-bold text-gray-600 dark:text-zinc-400 mb-1.5">光照条件描述 (模糊)</label>
                <select
                  value={lightDesc}
                  onChange={(e) => setLightDesc(e.target.value)}
                  className="w-full text-xs sm:text-sm font-sans px-3 py-2 bg-white dark:bg-zinc-900 border border-gray-150 dark:border-zinc-800 rounded-lg text-gray-700 dark:text-gray-300 focus:outline-none"
                >
                  <option value="光照充足">☀️ 阳光充沛 (高照度晴天多)</option>
                  <option value="强光直射">🔥 烈日曝晒 (干燥酷热强直射)</option>
                  <option value="半阴半阳">⛅ 半遮蔽半阴凉 (部分散色光照)</option>
                  <option value="阴暗潮湿">☁️ 蔽日阴天 (长期浓雾/树林荫蔽)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Temperature section */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs sm:text-sm font-bold text-gray-600 dark:text-zinc-400 mb-1.5">播种种植时气温 (°C)</label>
              <input
                type="text"
                placeholder="例如: 12"
                value={plantingTemp}
                onChange={(e) => setPlantingTemp(e.target.value)}
                className="w-full text-xs sm:text-sm font-mono px-3 py-2.5 bg-gray-50 dark:bg-zinc-950 border border-gray-150 dark:border-zinc-800 rounded-lg text-gray-800 dark:text-zinc-200 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-bold text-gray-600 dark:text-zinc-400 mb-1.5">生长周期预估平均气温 (°C)</label>
              <input
                type="text"
                placeholder="例如: 21"
                value={avgTemp}
                onChange={(e) => setAvgTemp(e.target.value)}
                className="w-full text-xs sm:text-sm font-mono px-3 py-2.5 bg-gray-50 dark:bg-zinc-950 border border-gray-150 dark:border-zinc-800 rounded-lg text-gray-800 dark:text-zinc-200 focus:outline-none"
              />
            </div>
          </div>

          {/* Trigger button */}
          <button
            type="button"
            onClick={handleCalculate}
            className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl text-sm tracking-wider transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
            id="calculate-agriculture-btn"
          >
            <Sparkles className="w-4 h-4" />
            <span>计算作物生态适配度与预期产量</span>
          </button>
        </div>

        {/* Right Output Diagnostic Column */}
        <div className="flex flex-col justify-center">
          {result ? (
            <div className="bg-emerald-50/20 dark:bg-zinc-950 border border-emerald-500/20 dark:border-zinc-800 rounded-2xl p-6 sm:p-8 space-y-6 animate-fade-in">
              <div className="flex items-center justify-between pb-3 border-b border-gray-100 dark:border-zinc-800 text-xs font-black tracking-widest text-emerald-600 dark:text-emerald-400 font-mono">
                <span>AGRONOMIC_DECISION_ENGINE</span>
                <span className="text-emerald-600 dark:text-emerald-400 flex items-center gap-1 bg-emerald-500/10 px-2.5 py-1 rounded-md">
                  <Check className="w-3.5 h-3.5" />
                  <span>计算已完成</span>
                </span>
              </div>

              {/* Suitability score gauge */}
              <div className="text-center py-5 bg-gradient-to-r from-indigo-500/5 to-emerald-500/5 border border-indigo-500/10 rounded-xl">
                <p className="text-xs sm:text-sm text-gray-500 uppercase tracking-wider font-bold">作物生境气候总体适配度</p>
                <div className="flex items-baseline justify-center gap-1 mt-1">
                  <span className="text-5xl sm:text-6xl font-black font-mono text-indigo-600 dark:text-indigo-400">
                    {result.suitability}
                  </span>
                  <span className="text-sm text-gray-400 font-bold">%</span>
                </div>
                <span className="inline-block px-4 py-1 rounded bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-black text-xs sm:text-sm mt-3 border border-indigo-500/20">
                  预期年景级别: {result.yieldGrade}
                </span>
              </div>

              {/* Yield Estimate Box - Primary is kg/hectare, secondary is kg/mu and kg/acre */}
              <div className="bg-white dark:bg-zinc-900 border border-gray-150/60 dark:border-zinc-850 p-6 rounded-xl text-center shadow-xs space-y-4">
                <div>
                  <span className="text-xs sm:text-sm text-gray-400 block font-bold uppercase tracking-wider">预期作物单位面积产量 (主要产出指标)</span>
                  <p className="text-3xl sm:text-4xl md:text-5xl font-black font-mono text-emerald-600 dark:text-emerald-400 mt-2">
                    ~ {Math.round(result.yieldEstimate * 15)} <span className="text-lg font-sans font-black text-gray-400">千克/公顷</span>
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-3 pt-4 border-t border-gray-100 dark:border-zinc-800">
                  <div className="p-3 bg-gray-50 dark:bg-zinc-950 rounded-lg">
                    <span className="text-xs text-gray-400 font-bold block mb-1">公斤/亩</span>
                    <span className="text-sm font-black font-mono text-gray-800 dark:text-zinc-200">~ {result.yieldEstimate} 公斤/亩</span>
                  </div>
                  <div className="p-3 bg-gray-50 dark:bg-zinc-950 rounded-lg">
                    <span className="text-xs text-gray-400 font-bold block mb-1">千克/英亩</span>
                    <span className="text-sm font-black font-mono text-gray-800 dark:text-zinc-200">~ {Math.round(result.yieldEstimate * 6.071)} 千克/英亩</span>
                  </div>
                </div>
              </div>

              {/* Diagnostics output logs */}
              <div className="space-y-3">
                <h4 className="text-xs sm:text-sm font-bold text-gray-500 uppercase tracking-wider">生境生态限速及缺陷因子诊断</h4>
                <div className="space-y-2">
                  {result.diagnostics.map((diag, index) => (
                    <div key={index} className="text-xs sm:text-sm text-rose-600 dark:text-rose-400 bg-rose-500/5 px-3.5 py-2 rounded-xl border border-rose-500/5 leading-relaxed font-semibold font-sans">
                      {diag}
                    </div>
                  ))}
                </div>
              </div>

              {/* Farm management suggestions */}
              <div className="space-y-3">
                <h4 className="text-xs sm:text-sm font-bold text-gray-500 uppercase tracking-wider">农业智能精准管理调控方案</h4>
                <div className="space-y-2">
                  {result.suggestions.map((sug, index) => (
                    <div key={index} className="text-xs sm:text-sm text-gray-700 dark:text-zinc-300 bg-gray-50 dark:bg-zinc-900 px-3.5 py-2 rounded-xl border border-gray-100 dark:border-zinc-850 leading-relaxed font-sans font-medium">
                      💡 {sug}
                    </div>
                  ))}
                </div>
              </div>

            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center py-20 text-center border-2 border-dashed border-gray-150 dark:border-zinc-800 rounded-2xl bg-gray-50/50 dark:bg-zinc-950/20 text-gray-400 p-6">
              <Sprout className="w-12 h-12 text-gray-300 dark:text-zinc-700 mb-4 animate-pulse" />
              <p className="text-sm sm:text-base font-black text-gray-600 dark:text-zinc-400">等待输入农业生境因子数据</p>
              <p className="text-xs sm:text-sm text-gray-400 dark:text-zinc-500 mt-2 max-w-sm leading-relaxed">
                在左侧配置作物种类、土壤介质类型、降雨指标组合以及播种/生长平均气温，计算器将自动运算多维农作适宜指数。
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
