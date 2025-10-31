import { Github, Twitter, Heart, Flame } from "lucide-react";

export function SimpleFooter() {
  return (
    <footer className="relative bg-black border-t border-orange-500/20 text-gray-300 py-12 overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-orange-500 to-transparent"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg flex items-center justify-center shadow-[0_0_20px_rgba(255,107,53,0.4)]">
              <Flame className="w-5 h-5 text-white animate-flicker" />
            </div>
            <span className="text-white font-mono">
              cha<span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-400 tracking-wider">OSS</span>labs
            </span>
          </div>

          <div className="flex items-center gap-2 text-gray-400 font-mono text-sm">
            Built in public <Flame className="w-4 h-4 text-orange-500 animate-flicker" /> Shipped fast
          </div>

          <div className="flex items-center gap-6">
            <a 
              href="https://github.com/chaosslabs" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:text-orange-400 transition-colors group"
            >
              <Github className="w-5 h-5 group-hover:animate-pulse" />
            </a>
            <a 
              href="#" 
              className="hover:text-orange-400 transition-colors group"
            >
              <Twitter className="w-5 h-5 group-hover:animate-pulse" />
            </a>
          </div>
        </div>

        <div className="border-t border-orange-500/10 mt-8 pt-8 text-center text-gray-500 font-mono text-xs">
          © 2025 chaOSSlabs · All projects released under MIT License · Built with ❤️ and chaos
        </div>
      </div>
    </footer>
  );
}
