import { ImageOff, WifiOff } from 'lucide-react';
import { motion } from 'motion/react';

interface BlankBlockProps {
  heightClass?: string;
  label?: string;
  aspectRatio?: string;
}

export default function BlankBlock({
  heightClass = 'h-64',
  label = '未检索到 Cloudflare R2 图像数据',
  aspectRatio = '',
}: BlankBlockProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={`relative w-full ${heightClass} ${aspectRatio} rounded-2xl border border-dashed border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-zinc-900/50 flex flex-col items-center justify-center p-6 text-center overflow-hidden group`}
      id="blank-block-container"
    >
      {/* Blueprint Grid Lines Accent */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#27272a_1px,transparent_1px),linear-gradient(to_bottom,#27272a_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]opacity-60 pointer-events-none" />

      {/* Decorative Corner Anchors */}
      <div className="absolute top-3 left-3 w-2 h-2 border-t-2 border-l-2 border-gray-300 dark:border-gray-600" />
      <div className="absolute top-3 right-3 w-2 h-2 border-t-2 border-r-2 border-gray-300 dark:border-gray-600" />
      <div className="absolute bottom-3 left-3 w-2 h-2 border-b-2 border-l-2 border-gray-300 dark:border-gray-600" />
      <div className="absolute bottom-3 right-3 w-2 h-2 border-b-2 border-r-2 border-gray-300 dark:border-gray-600" />

      <motion.div
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
        className="relative z-10 flex flex-col items-center"
      >
        <div className="p-4 rounded-full bg-white dark:bg-zinc-800 shadow-sm border border-gray-100 dark:border-zinc-700 flex items-center justify-center text-gray-400 group-hover:text-amber-500 transition-colors duration-300">
          <ImageOff className="w-8 h-8" />
        </div>
        
        <p className="mt-4 text-sm font-medium text-gray-500 dark:text-gray-400 flex items-center gap-1.5 font-sans">
          <WifiOff className="w-4 h-4 text-gray-400" />
          <span>{label}</span>
        </p>
        <p className="mt-1 text-xs text-gray-400 dark:text-gray-500 max-w-xs leading-relaxed font-sans">
          客户端正在轮询 Cloudflare 分布式边缘网关，当前状态返回: <code className="bg-gray-100 dark:bg-zinc-800 px-1 rounded text-[10px] font-mono font-bold text-gray-500">404 EMPTY_CHUNKS</code>
        </p>
      </motion.div>
    </motion.div>
  );
}
