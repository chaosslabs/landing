import { Github } from "lucide-react";

export function SimpleHero() {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden bg-black">
      {/* Single radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-[radial-gradient(ellipse_at_center,rgba(255,107,53,0.12)_0%,transparent_70%)]"></div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-32 z-10">
        <h1 className="mb-6 text-white text-5xl sm:text-6xl lg:text-7xl tracking-tight font-semibold font-mono opacity-0 animate-fade-in-up drop-shadow-[0_0_40px_rgba(255,107,53,0.3)]">
          cha<span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-red-500 to-amber-500 tracking-wider">oss</span>labs
        </h1>

        <p className="text-orange-300/80 font-mono text-lg sm:text-xl mb-8 uppercase tracking-[0.2em] opacity-0 animate-fade-in-up animation-delay-100">
          forged in chaos
        </p>

        <p className="text-gray-400 max-w-xl mx-auto mb-12 text-lg sm:text-xl leading-relaxed font-sans opacity-0 animate-fade-in-up animation-delay-200">
          an ideas incubator that turns experimental concepts into open source software.
          we embrace the chaos of building—testing ideas in the forge, shipping fast, and building in public.
        </p>

        <div className="opacity-0 animate-fade-in-up animation-delay-300">
          <a
            href="https://github.com/chaosslabs"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-8 py-3.5 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-medium rounded-lg hover:from-orange-400 hover:to-orange-500 transition-all duration-200 shadow-[0_0_20px_rgba(255,107,53,0.25)] hover:shadow-[0_0_30px_rgba(255,107,53,0.4)] font-mono text-sm"
          >
            <Github className="w-5 h-5" />
            <span>
              github.com/chaosslabs
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
