import { Github, Twitter, Mail, Globe } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-zinc-950 text-zinc-500 font-sans border-t border-zinc-900 transition-colors duration-300" id="main-footer">
      
      {/* Simplified Footer Segment */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Simple Info Declarations */}
          <div className="space-y-1.5 text-center md:text-left">
            <span className="text-sm font-extrabold tracking-wider text-zinc-300">网站名称</span>
            <p className="text-xs text-zinc-400 max-w-md font-light leading-relaxed">
              本站采用先进的前后端分离与高可靠分布式数据存储架构，为用户提供极致、顺畅且安全的高动态多媒体与摄影内容消费体验。
            </p>
          </div>

          {/* Social Icons integrated in footer */}
          <div className="flex space-x-3">
            <a href="#github" className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-all cursor-pointer" aria-label="GitHub">
              <Github className="w-4.5 h-4.5" />
            </a>
            <a href="#twitter" className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-all cursor-pointer" aria-label="Twitter">
              <Twitter className="w-4.5 h-4.5" />
            </a>
            <a href="#mail" className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-all cursor-pointer" aria-label="Mail">
              <Mail className="w-4.5 h-4.5" />
            </a>
            <a href="#website" className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-all cursor-pointer" aria-label="Website">
              <Globe className="w-4.5 h-4.5" />
            </a>
          </div>

        </div>

        {/* Divider line */}
        <div className="border-t border-zinc-900 my-6" />

        {/* Bottom copyright segment */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-sans">
          <p>© {currentYear} 网站名称. 保留所有权利。</p>
          <div className="flex items-center gap-4 text-[11px]">
            <a href="#terms" className="hover:text-zinc-300 transition-colors">服务条款 (Terms)</a>
            <span className="text-zinc-800">|</span>
            <a href="#privacy" className="hover:text-zinc-300 transition-colors">隐私权政策 (Privacy)</a>
            <span className="text-zinc-800">|</span>
            <span className="text-zinc-600">系统指纹: SECURE_STATIC_VERIFIED</span>
          </div>
        </div>

      </div>

    </footer>
  );
}
