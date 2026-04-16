import { Github, Flame } from "lucide-react";

export function SimpleFooter() {
  return (
    <footer className="relative bg-[#030303] text-gray-300 overflow-hidden">
      {/* Top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        {/* Main footer */}
        <div className="py-16 flex flex-col md:flex-row justify-between items-center gap-8">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start gap-3">
            <span className="font-mono font-bold text-lg text-white">
              cha<span className="text-orange-500">oss</span>labs
            </span>
            <div className="flex items-center gap-2 text-gray-500 font-mono text-xs">
              <Flame className="w-3 h-3 text-orange-500 animate-flicker" />
              <span>forged in chaos</span>
            </div>
          </div>

          {/* Links */}
          <div className="flex items-center gap-8">
            <a
              href="https://github.com/chaosslabs"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 text-gray-500 hover:text-orange-400 transition-colors font-mono text-sm"
            >
              <Github className="w-4 h-4" />
              <span>github</span>
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/[0.04] py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-gray-600 font-mono text-xs">
          <span>&copy; {new Date().getFullYear()} chaosslabs</span>
          <span>all projects released under mit license</span>
        </div>
      </div>
    </footer>
  );
}
