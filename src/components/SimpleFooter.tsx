import { Github, Flame } from "lucide-react";

export function SimpleFooter() {
  return (
    <footer className="relative bg-black border-t border-white/[0.06] text-gray-300 py-12 overflow-hidden">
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

        <div className="border-t border-white/[0.06] mt-8 pt-8 text-center text-gray-500 font-mono text-sm">
          &copy; {new Date().getFullYear()} chaosslabs &middot; all projects released under mit license &middot; built with chaos
        </div>
      </div>
    </footer>
  );
}
