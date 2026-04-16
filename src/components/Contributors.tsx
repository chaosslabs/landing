import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Card, CardContent } from "./ui/card";
import { Github } from "lucide-react";

const contributors = [
  {
    name: "bianca rosa",
    role: "founder",
    avatar: "https://avatars.githubusercontent.com/u/1480558?v=4",
    github: "biancarosa",
    contributions: 221
  }
];

export function Contributors() {
  return (
    <section className="relative py-24 bg-gradient-to-b from-[#0a0a0a] via-[#0d0700] to-[#0a0a0a] border-t border-white/[0.06] overflow-hidden">
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className="text-center mb-12">
          <h2 className="mb-3 text-white text-3xl sm:text-4xl font-semibold tracking-tight">contributors</h2>
          <p className="text-gray-500 text-sm font-mono uppercase tracking-widest">
            chaotic minds
          </p>
        </div>

        <div className="flex justify-center">
          {contributors.map((contributor, index) => (
            <Card
              key={index}
              className="bg-white/[0.03] border-white/[0.06] hover:border-white/[0.12] transition-all duration-300 group max-w-xs"
            >
              <CardContent className="pt-6 text-center">
                <div className="relative mb-3 inline-block">
                  <Avatar className="w-20 h-20 mx-auto border-2 border-white/10 group-hover:border-white/20 transition-all">
                    <AvatarImage src={contributor.avatar} alt={contributor.name} />
                    <AvatarFallback className="bg-gradient-to-br from-orange-500/20 to-red-500/20 text-orange-300">
                      {contributor.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                </div>
                <h3 className="mb-1 text-white font-medium">{contributor.name}</h3>
                <p className="text-gray-500 text-sm mb-2">{contributor.role}</p>
                <a
                  href={`https://github.com/${contributor.github}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-orange-400 hover:text-orange-300 transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>@{contributor.github}</span>
                </a>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="https://github.com/chaosslabs"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-orange-400 hover:text-orange-300 transition-colors underline decoration-orange-500/30 underline-offset-4 hover:decoration-orange-400 group"
          >
            <span>view all on github</span>
            <Github className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
