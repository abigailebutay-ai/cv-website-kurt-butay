import type { Metadata } from "next"
import { ProjectCard } from "@/components/projects/project-card"
import { ProjectFilter } from "@/components/projects/project-filter"

export const metadata: Metadata = {
  title: "Projects | Kurt Jakes Andrei Butay",
  description: "A showcase of my development projects, including web applications, mobile apps, and academic work.",
}

const projects = [
  {
    title: "AI Agent Dev Setup Butay",
    description: "Development setup and configuration for AI agent projects, including necessary tools and frameworks.",
    tags: ["AI", "Development", "Setup"],
    category: "Academic Project",
    githubUrl: "https://github.com/abigailebutay-ai/ai-agent-dev-setup-butay",
    featured: true,
  },
  {
    title: "AI Agent Dev Setup Kurt",
    description: "Personal development environment setup for AI agent development and experimentation.",
    tags: ["AI", "Development", "Setup"],
    category: "Academic Project",
    githubUrl: "https://github.com/abigailebutay-ai/ai-agent-dev-setup-kurt",
    featured: false,
  },
  {
    title: "AI Agent Dev Setup Kurt Butay",
    description: "Comprehensive setup repository for AI agent development projects and configurations.",
    tags: ["AI", "Development", "Setup"],
    category: "Academic Project",
    githubUrl: "https://github.com/abigailebutay-ai/ai-agent-dev-setup-KurtButay",
    featured: false,
  },
  {
    title: "Butay Activity 6",
    description: "Programming activity project, likely a coursework assignment involving C++ development.",
    tags: ["C++", "Academic", "Programming"],
    category: "Academic Project",
    githubUrl: "https://github.com/abigailebutay-ai/butay_activity6",
    featured: false,
  },
  {
    title: "Lab Butayyy",
    description: "Laboratory project repository for PHP development, containing web development exercises and assignments.",
    tags: ["PHP", "Web Development", "Academic"],
    category: "Academic Project",
    githubUrl: "https://github.com/abigailebutay-ai/lab_butayyy",
    featured: false,
  },
  {
    title: "Next.js Boilerplate",
    description: "This is my nextjs boiler plate code for sample deployment",
    tags: ["Next.js", "TypeScript", "Boilerplate"],
    category: "Personal Project",
    githubUrl: "https://github.com/abigailebutay-ai/nextjs-biolerplate",
    featured: true,
  },
]

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <div className="mb-12">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Projects
        </h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          A collection of projects I&apos;ve worked on, from production applications 
          to open-source contributions and personal experiments.
        </p>
      </div>

      <ProjectFilter />

      {/* Featured Projects */}
      <section className="mb-16">
        <h2 className="mb-6 text-lg font-medium text-foreground">Featured</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects
            .filter((p) => p.featured)
            .map((project, index) => (
              <ProjectCard key={index} {...project} />
            ))}
        </div>
      </section>

      {/* All Projects */}
      <section>
        <h2 className="mb-6 text-lg font-medium text-foreground">All Projects</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects
            .filter((p) => !p.featured)
            .map((project, index) => (
              <ProjectCard key={index} {...project} />
            ))}
        </div>
      </section>
    </div>
  )
}
