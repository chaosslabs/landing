import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Card, CardContent } from "./ui/card";
import { Github } from "lucide-react";

const contributors = [
  {
    name: "Alex Chen",
    role: "Core Maintainer",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
    github: "alexchen",
    contributions: 1247
  },
  {
    name: "Sarah Mitchell",
    role: "Lead Developer",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    github: "sarahmitchell",
    contributions: 983
  },
  {
    name: "Marcus Johnson",
    role: "Core Maintainer",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus",
    github: "marcusj",
    contributions: 876
  },
  {
    name: "Emily Rodriguez",
    role: "Developer",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emily",
    github: "emilyrodriguez",
    contributions: 654
  },
  {
    name: "David Kim",
    role: "Developer",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=David",
    github: "davidkim",
    contributions: 543
  },
  {
    name: "Jessica Taylor",
    role: "Developer",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jessica",
    github: "jesstaylor",
    contributions: 421
  },
  {
    name: "Ryan Patel",
    role: "Contributor",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ryan",
    github: "ryanpatel",
    contributions: 312
  },
  {
    name: "Olivia Brown",
    role: "Contributor",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Olivia",
    github: "oliviabrown",
    contributions: 287
  },
  {
    name: "James Wilson",
    role: "Contributor",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=James",
    github: "jameswilson",
    contributions: 234
  },
  {
    name: "Sophia Lee",
    role: "Contributor",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sophia",
    github: "sophialee",
    contributions: 198
  },
  {
    name: "Michael Garcia",
    role: "Contributor",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael",
    github: "michaelgarcia",
    contributions: 176
  },
  {
    name: "Emma Anderson",
    role: "Contributor",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emma",
    github: "emmaanderson",
    contributions: 143
  }
];

export function Contributors() {
  return (
    <section className="relative py-20 bg-gradient-to-b from-black via-[#0f0500] to-black overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl animate-glow-pulse"></div>
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl animate-glow-pulse animation-delay-2000"></div>
      </div>

      {/* Scanline effect */}
      <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(255,107,53,0.01)_50%)] bg-[length:100%_4px] pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className="text-center mb-12">
          <h2 className="mb-4 text-white drop-shadow-[0_0_20px_rgba(255,107,53,0.3)]">Contributors</h2>
          <p className="text-gray-400">
            Amazing people who make chaOSSlabs possible
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
          {contributors.map((contributor, index) => (
            <Card 
              key={index} 
              className="bg-gradient-to-br from-[#1a1a1a] to-[#0f0f0f] border-orange-500/20 hover:border-orange-500/40 transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,107,53,0.2)] group"
            >
              <CardContent className="pt-6 text-center">
                <div className="relative mb-3 inline-block">
                  <Avatar className="w-20 h-20 mx-auto border-2 border-orange-500/30 group-hover:border-orange-500/60 transition-all">
                    <AvatarImage src={contributor.avatar} alt={contributor.name} />
                    <AvatarFallback className="bg-gradient-to-br from-orange-500/20 to-red-500/20 text-orange-300">
                      {contributor.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 to-red-500 rounded-full opacity-0 group-hover:opacity-20 blur transition-opacity"></div>
                </div>
                <h3 className="mb-1 text-white">{contributor.name}</h3>
                <p className="text-gray-400 mb-2">{contributor.role}</p>
                <a 
                  href={`https://github.com/${contributor.github}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-orange-400 hover:text-orange-300 transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>@{contributor.github}</span>
                </a>
                <p className="text-gray-500 mt-2">
                  {contributor.contributions.toLocaleString()} commits
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-400 mb-4">
            + 250 more contributors across all projects
          </p>
          <a 
            href="https://github.com/chaosslabs"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-orange-400 hover:text-orange-300 transition-colors group"
          >
            <span className="border-b border-orange-500/30 group-hover:border-orange-400 transition-colors">
              View all on GitHub
            </span>
            <Github className="w-4 h-4 group-hover:animate-pulse" />
          </a>
        </div>
      </div>
    </section>
  );
}
