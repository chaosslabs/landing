import { Flame, Zap, Globe } from "lucide-react";

const values = [
  {
    icon: Flame,
    title: "embrace chaos",
    description: "the best ideas come from experimentation. we don't wait for perfection — we test, break, and iterate until something great emerges.",
    gradient: "from-orange-500 to-red-500",
  },
  {
    icon: Zap,
    title: "ship fast",
    description: "speed is a feature. we go from concept to code in days, not months. every idea deserves a chance to prove itself in the real world.",
    gradient: "from-amber-500 to-orange-500",
  },
  {
    icon: Globe,
    title: "build in public",
    description: "transparency is power. every line of code, every decision, every failure — all out in the open. that's how trust is built.",
    gradient: "from-red-500 to-pink-500",
  },
];

export function Manifesto() {
  return (
    <section id="manifesto" className="relative py-32 bg-[#050505] overflow-hidden">
      {/* Subtle grid lines */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `linear-gradient(rgba(255,107,53,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,107,53,0.3) 1px, transparent 1px)`,
        backgroundSize: '64px 64px',
      }} />

      {/* Gradient accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        {/* Section header */}
        <div className="text-center mb-20">
          <p className="text-orange-500/80 font-mono text-xs uppercase tracking-[0.3em] mb-4 opacity-0 animate-fade-in-up">
            // our philosophy
          </p>
          <h2 className="text-white text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-6 opacity-0 animate-fade-in-up animation-delay-100">
            ideas need <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500">fire</span> to become real
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto text-lg opacity-0 animate-fade-in-up animation-delay-200">
            we're not a company. we're a forge where ideas are tested by fire and shaped into tools that anyone can use.
          </p>
        </div>

        {/* Values grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {values.map((value, index) => (
            <div
              key={index}
              className={`group relative p-8 rounded-2xl glass glass-hover transition-all duration-500 opacity-0 animate-fade-in-up animation-delay-${(index + 3) * 100}`}
            >
              {/* Icon */}
              <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${value.gradient} mb-6 shadow-lg transition-transform duration-300 group-hover:scale-110`}>
                <value.icon className="w-6 h-6 text-white" />
              </div>

              {/* Content */}
              <h3 className="text-white text-xl font-semibold mb-3 font-mono">
                {value.title}
              </h3>
              <p className="text-gray-400 leading-relaxed text-sm">
                {value.description}
              </p>

              {/* Bottom accent */}
              <div className={`absolute bottom-0 left-8 right-8 h-px bg-gradient-to-r ${value.gradient} opacity-0 group-hover:opacity-30 transition-opacity duration-500`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
