import { Github } from "lucide-react";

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
        <div className="inline-flex items-center gap-2 px-4 py-1 bg-gradient-to-r from-orange-500/20 to-red-500/20 border border-orange-500/30 text-orange-400 rounded-full mb-6 backdrop-blur-sm font-mono text-xs">
          <img src="https://avatars.githubusercontent.com/u/241243078?s=400&u=9d4cb3d3455518c43c87fafa5219e50001bedd57&v=4" alt="chaOSSlabs logo" className="w-4 h-4 animate-flicker" />
          <span>$ ./ideas_to_software</span>
          <img src="https://avatars.githubusercontent.com/u/241243078?s=400&u=9d4cb3d3455518c43c87fafa5219e50001bedd57&v=4" alt="chaOSSlabs logo" className="w-4 h-4 animate-flicker" />
        </div>

        <h1 className="mb-4 text-white drop-shadow-[0_0_30px_rgba(255,107,53,0.5)] font-mono">
          cha<span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-red-500 to-amber-500 tracking-wider">OSS</span>labs
        </h1>

        <p className="text-orange-400 font-mono text-2xl mb-6 drop-shadow-[0_0_20px_rgba(255,107,53,0.4)]">
          forged in chaos
        </p>

        <p className="text-gray-300 max-w-2xl mx-auto mb-8 drop-shadow-lg text-lg">
          An ideas incubator that turns experimental concepts into open source software.
          We embrace the chaos of building—testing ideas in the forge, shipping fast, and building in public.
        </p>

        <a
          href="https://github.com/chaosslabs"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-orange-500/10 to-red-500/10 border border-orange-500/30 text-gray-300 hover:text-orange-300 hover:border-orange-500/60 transition-all duration-300 rounded-lg group font-mono text-sm hover:shadow-[0_0_20px_rgba(255,107,53,0.2)]"
        >
          <Github className="w-5 h-5 text-orange-400 group-hover:animate-pulse" />
          <span>
            $ git clone github.com/chaosslabs
          </span>
        </a>
      </div>
    </section>
  );
}
