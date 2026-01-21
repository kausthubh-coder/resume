import { Github, Twitter, ExternalLink, PlayCircle } from "lucide-react";
import Link from "next/link";

interface Project {
  title: string;
  description: string;
  github?: string;
  link?: string;
  icon?: React.ReactNode;
}

const projects: Project[] = [
  {
    title: "Studi",
    description: "Interactive learning platform with AI and a realtime AI tutor that uses voice.",
    link: "https://studi.ink",
    github: "https://github.com/kausthubh-coder/shru",
  },
  {
    title: "Better Context (btca)",
    description: "Solves the problem of AI coding agents having out-of-date info. CLI tool & platform.",
    link: "https://btca.dev",
    github: "https://github.com/kausthubh-coder/better-context",
  },
  {
    title: "Dil Game",
    description: "A game for friends to show appreciation. Unlocks messages from me when you beat a level.",
    link: "https://dil-game.vercel.app/",
    github: "https://github.com/kausthubh-coder/game",
  },
  {
    title: "Studi (Legacy)",
    description: "Old project (studi-2). AI agent that interacts with Canvas LMS to help with studying and homework.",
    github: "https://github.com/kausthubh-coder/studi-2",
  },
  {
    title: "Lost & Found System",
    description: "A management system for lost and found items.",
    github: "https://github.com/kausthubh-coder/lostfound",
  },
  {
    title: "YouTube Channel",
    description: "Content on coding and hacking Roblox.",
    link: "https://www.youtube.com/@bluez6812",
    icon: <PlayCircle size={16} />,
  },
];

export default function Home() {
  return (
    <main className="space-y-16">
      {/* Header Section */}
      <section className="flex flex-col gap-4">
        <div className="flex justify-between items-start">
          <div className="space-y-2">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white glitch-effect">
              Kausthubh
            </h1>
            <p className="text-lg text-gray-400">AI Engineer & Developer</p>
          </div>
          
          <div className="flex gap-4 p-2 border border-dashed border-gray-800 rounded-lg">
            <a
              href="https://github.com/kausthubh-coder"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors"
            >
              <Github size={24} />
            </a>
            <a
              href="https://x.com/KausthubhOS"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors"
            >
              <Twitter size={24} />
            </a>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="space-y-8">
        <h2 className="text-xl font-semibold text-gray-200 border-l-2 border-gray-700 pl-3">
          Projects
        </h2>
        
        <div className="grid gap-8">
          {projects.map((project, index) => (
            <div 
              key={index} 
              className="group relative p-4 border border-gray-900 bg-gray-900/20 hover:border-gray-700 hover:bg-gray-900/40 transition-all rounded-md"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-2">
                <h3 className="text-lg font-medium text-white group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h3>
                
                <div className="flex gap-3">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-500 hover:text-white text-sm flex items-center gap-1"
                    >
                      <Github size={14} />
                      <span className="hidden md:inline">Source</span>
                    </a>
                  )}
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-500 hover:text-white text-sm flex items-center gap-1"
                    >
                      {project.icon || <ExternalLink size={14} />}
                      <span className="hidden md:inline">Visit</span>
                    </a>
                  )}
                </div>
              </div>
              
              <p className="text-gray-400 text-sm leading-relaxed">
                {project.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="pt-12 text-center text-xs text-gray-600">
        <p>echo "Designed by Kausthubh" {'>'} footer.txt</p>
      </footer>
    </main>
  );
}
