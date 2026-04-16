import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Github, ArrowUpRight } from "lucide-react";

const contributors = [
  {
    name: "bianca rosa",
    role: "founder",
    avatar: "https://avatars.githubusercontent.com/u/1480558?v=4",
    github: "biancarosa",
  },
];

export function Contributors() {
  return (
    <section className="relative py-32 bg-[#050505] overflow-hidden">
      {/* Top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[radial-gradient(ellipse_at_center,rgba(255,107,53,0.05)_0%,transparent_70%)]" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className="text-center mb-16">
          <p className="text-orange-500/80 font-mono text-xs uppercase tracking-[0.3em] mb-4 opacity-0 animate-fade-in-up">
            // the team
          </p>
          <h2 className="text-white text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-6 opacity-0 animate-fade-in-up animation-delay-100">
            chaotic minds
          </h2>
          <p className="text-gray-500 max-w-md mx-auto opacity-0 animate-fade-in-up animation-delay-200">
            small team, big ambitions. building the future one experiment at a time.
          </p>
        </div>

        <div className="flex justify-center mb-16">
          {contributors.map((contributor, index) => (
            <a
              key={index}
              href={`https://github.com/${contributor.github}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative p-8 rounded-2xl glass glass-hover transition-all duration-500 max-w-sm w-full opacity-0 animate-fade-in-up animation-delay-300"
            >
              <div className="flex flex-col items-center text-center">
                {/* Avatar with glow ring */}
                <div className="relative mb-6">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-orange-500 to-red-500 blur-lg opacity-20 group-hover:opacity-40 transition-opacity" />
                  <Avatar className="w-24 h-24 border-2 border-white/10 group-hover:border-orange-500/30 transition-all duration-300">
                    <AvatarImage src={contributor.avatar} alt={contributor.name} />
                    <AvatarFallback className="bg-gradient-to-br from-orange-500/20 to-red-500/20 text-orange-300 text-xl">
                      {contributor.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                </div>

                {/* Info */}
                <h3 className="text-white text-lg font-semibold mb-1">{contributor.name}</h3>
                <p className="text-orange-400/70 text-sm font-mono mb-4">{contributor.role}</p>

                <div className="inline-flex items-center gap-2 text-gray-400 group-hover:text-orange-400 transition-colors font-mono text-sm">
                  <Github className="w-4 h-4" />
                  <span>@{contributor.github}</span>
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-all -translate-y-1 group-hover:translate-y-0" />
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Join CTA */}
        <div className="text-center opacity-0 animate-fade-in-up animation-delay-400">
          <div className="inline-flex flex-col items-center gap-4 p-8 rounded-2xl border border-dashed border-white/[0.08] hover:border-orange-500/20 transition-colors">
            <p className="text-gray-500 font-mono text-sm">want to contribute?</p>
            <a
              href="https://github.com/chaosslabs"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-orange-400 hover:text-orange-300 transition-colors font-mono text-sm animated-underline"
            >
              <span>join us on github</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
