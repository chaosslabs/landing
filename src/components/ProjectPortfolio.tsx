import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Github, Star, GitFork, ExternalLink } from "lucide-react";

const projects = [
  {
    name: "DevFlow",
    description: "A modern workflow automation tool for developers. Streamline your CI/CD pipelines with intuitive visual programming.",
    stars: 2847,
    forks: 342,
    language: "TypeScript",
    languageColor: "bg-blue-400",
    topics: ["automation", "ci-cd", "devops"],
    link: "https://github.com/chaosslabs/devflow"
  },
  {
    name: "QuickDB",
    description: "Lightning-fast in-memory database with Redis-compatible API. Perfect for caching and real-time applications.",
    stars: 1653,
    forks: 198,
    language: "Rust",
    languageColor: "bg-orange-400",
    topics: ["database", "cache", "redis"],
    link: "https://github.com/chaosslabs/quickdb"
  },
  {
    name: "CodeGen CLI",
    description: "Code generation toolkit that understands your project structure. Generate boilerplate, tests, and documentation automatically.",
    stars: 3921,
    forks: 521,
    language: "Go",
    languageColor: "bg-cyan-400",
    topics: ["cli", "code-generation", "productivity"],
    link: "https://github.com/chaosslabs/codegen"
  },
  {
    name: "ReactFlow UI",
    description: "Beautiful, accessible React component library. Built with TypeScript and Tailwind CSS, fully customizable.",
    stars: 5234,
    forks: 687,
    language: "TypeScript",
    languageColor: "bg-blue-400",
    topics: ["react", "components", "ui-library"],
    link: "https://github.com/chaosslabs/reactflow-ui"
  },
  {
    name: "APIForge",
    description: "REST API framework with automatic OpenAPI documentation, validation, and type safety. Build APIs in minutes.",
    stars: 2156,
    forks: 289,
    language: "Python",
    languageColor: "bg-yellow-400",
    topics: ["api", "framework", "openapi"],
    link: "https://github.com/chaosslabs/apiforge"
  },
  {
    name: "LogStream",
    description: "Real-time log aggregation and analysis platform. Simple, fast, and scalable logging for modern applications.",
    stars: 1432,
    forks: 167,
    language: "Go",
    languageColor: "bg-cyan-400",
    topics: ["logging", "monitoring", "observability"],
    link: "https://github.com/chaosslabs/logstream"
  }
];

export function ProjectPortfolio() {
  return (
    <section className="relative py-20 bg-black overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-red-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className="text-center mb-12">
          <h2 className="mb-4 text-white drop-shadow-[0_0_20px_rgba(255,107,53,0.3)] font-mono">
            <span className="text-orange-400 font-mono text-sm">&gt;</span> shipped from the forge
          </h2>
          <p className="text-gray-400 font-mono text-sm">
            # Ideas tested by fire, refined in chaos, released as open source
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <Card 
              key={index} 
              className="bg-gradient-to-br from-[#1a1a1a] to-[#0f0f0f] border-orange-500/20 hover:border-orange-500/40 transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,107,53,0.2)] group"
            >
              <CardHeader>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <CardTitle className="flex items-center gap-2 text-white">
                    <Github className="w-5 h-5 text-orange-400" />
                    {project.name}
                  </CardTitle>
                  <a 
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-orange-400 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
                <CardDescription className="text-gray-400">{project.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4 mb-3 text-gray-400">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-amber-400" />
                    <span>{project.stars.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <GitFork className="w-4 h-4 text-cyan-400" />
                    <span>{project.forks.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className={`w-3 h-3 rounded-full ${project.languageColor} shadow-lg`} />
                    <span>{project.language}</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.topics.map((topic, i) => (
                    <Badge 
                      key={i} 
                      variant="secondary"
                      className="bg-orange-500/10 text-orange-300 border-orange-500/20 hover:bg-orange-500/20"
                    >
                      {topic}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
