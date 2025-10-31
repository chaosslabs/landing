import { Github, Flame } from "lucide-react";

export function SimpleHero() {
  return (
    <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-gradient-to-b from-black via-[#1a0a00] to-black">
      {/* Animated background effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-orange-500/20 rounded-full blur-3xl animate-blob"></div>
        <div className="absolute top-40 right-1/4 w-96 h-96 bg-red-500/20 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-20 left-1/2 w-96 h-96 bg-amber-500/20 rounded-full blur-3xl animate-blob animation-delay-4000"></div>
      </div>

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,107,53,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,107,53,0.03)_1px,transparent_1px)] bg-[size:50px_50px]"></div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20 z-10">
        <div className="inline-flex items-center gap-2 px-4 py-1 bg-gradient-to-r from-orange-500/20 to-red-500/20 border border-orange-500/30 text-orange-400 rounded-full mb-6 backdrop-blur-sm">
          <Flame className="w-4 h-4 animate-flicker" />
          <span>Chaos + OSS</span>
          <Flame className="w-4 h-4 animate-flicker" />
        </div>
        
        <h1 className="mb-6 text-white drop-shadow-[0_0_30px_rgba(255,107,53,0.5)]">
          cha<span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-red-500 to-amber-500">OSS</span>labs
        </h1>
        
        <p className="text-gray-300 max-w-2xl mx-auto mb-8 drop-shadow-lg">
          We build open source software that developers love. 
          Our mission is to create tools that make development more enjoyable and productive.
        </p>

        <a 
          href="https://github.com/chaosslabs" 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-gray-300 hover:text-orange-400 transition-colors group"
        >
          <Github className="w-5 h-5 group-hover:animate-pulse" />
          <span className="border-b border-gray-600 group-hover:border-orange-400 transition-colors">
            github.com/chaosslabs
          </span>
        </a>
      </div>
    </section>
  );
}
