import { Github, ArrowDown } from "lucide-react";

export function SimpleHero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#050505]">
      {/* Dot grid background */}
      <div className="absolute inset-0 dot-grid opacity-40" />

      {/* Gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(255,107,53,0.08)_0%,transparent_70%)] animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-[radial-gradient(ellipse_at_center,rgba(255,69,0,0.06)_0%,transparent_70%)] animate-pulse-glow animation-delay-500" />

      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-orange-500/40 to-transparent" />

      {/* Noise overlay */}
      <div className="absolute inset-0 noise-overlay" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
        {/* Terminal tag */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-10 rounded-full glass opacity-0 animate-fade-in-up">
          <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse-glow" />
          <span className="text-gray-400 font-mono text-xs tracking-wider">open source ideas incubator</span>
        </div>

        {/* Main title */}
        <h1 className="mb-8 text-white text-6xl sm:text-7xl lg:text-8xl xl:text-9xl tracking-tighter font-bold font-mono opacity-0 animate-fade-in-up animation-delay-100 text-glow leading-none">
          cha<span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-red-500 to-amber-500 animate-shimmer">oss</span>labs
        </h1>

        {/* Tagline */}
        <div className="flex items-center justify-center gap-4 mb-10 opacity-0 animate-fade-in-up animation-delay-200">
          <div className="h-px w-12 bg-gradient-to-r from-transparent to-orange-500/50" />
          <p className="text-orange-400/90 font-mono text-sm sm:text-base uppercase tracking-[0.3em]">
            forged in chaos
          </p>
          <div className="h-px w-12 bg-gradient-to-l from-transparent to-orange-500/50" />
        </div>

        {/* Description */}
        <p className="text-gray-400 max-w-2xl mx-auto mb-14 text-lg sm:text-xl leading-relaxed font-light opacity-0 animate-fade-in-up animation-delay-300">
          we turn experimental concepts into open source software.
          <br className="hidden sm:block" />
          embrace the chaos. ship fast. build in public.
        </p>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 opacity-0 animate-fade-in-up animation-delay-400">
          <a
            href="https://github.com/chaosslabs"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-medium rounded-xl hover:from-orange-400 hover:to-orange-500 transition-all duration-300 shadow-[0_0_30px_rgba(255,107,53,0.25)] hover:shadow-[0_0_50px_rgba(255,107,53,0.4)] hover:scale-[1.02] font-mono text-sm"
          >
            <Github className="w-5 h-5 transition-transform group-hover:rotate-12" />
            <span>explore on github</span>
          </a>
          <a
            href="#manifesto"
            className="inline-flex items-center gap-2 px-8 py-4 text-gray-400 hover:text-white font-mono text-sm rounded-xl glass glass-hover transition-all duration-300"
          >
            <span>learn more</span>
            <ArrowDown className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 opacity-0 animate-fade-in animation-delay-800">
        <div className="w-5 h-8 rounded-full border border-white/10 flex items-start justify-center p-1">
          <div className="w-1 h-2 rounded-full bg-orange-500/60 animate-float" />
        </div>
      </div>
    </section>
  );
}
