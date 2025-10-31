import { Github, Heart, Flame } from "lucide-react";

export function SimpleFooter() {
  return (
    <footer className="relative bg-black border-t border-orange-500/20 text-gray-300 py-12 overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-orange-500 to-transparent"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 text-gray-400 font-mono text-sm">
            built in public <Flame className="w-4 h-4 text-orange-500 animate-flicker" /> shipped fast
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
          </div>
        </div>

        <div className="border-t border-orange-500/10 mt-8 pt-8 text-center text-gray-500 font-mono text-xs">
          © 2025 chaosslabs · all projects released under mit license · built with ❤️ and chaos
        </div>
      </div>
    </footer>
  );
}
