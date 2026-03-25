import { ExternalLink } from "lucide-react"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"

const workExperience = [
  {
    title: "Senior Frontend Engineer",
    company: "TechCorp",
    companyUrl: "https://example.com",
    period: "2022 - Present",
    description:
      "Lead frontend development for customer-facing applications serving 1M+ users. Implemented design system that improved development velocity by 40%.",
    skills: ["React", "TypeScript", "Next.js", "GraphQL"],
  },
  {
    title: "Software Engineer",
    company: "StartupXYZ",
    companyUrl: "https://example.com",
    period: "2020 - 2022",
    description:
      "Built and maintained core product features. Led migration from legacy codebase to modern React architecture, reducing bundle size by 60%.",
    skills: ["React", "Node.js", "PostgreSQL", "AWS"],
  },
  {
    title: "Junior Developer",
    company: "WebAgency",
    companyUrl: "https://example.com",
    period: "2019 - 2020",
    description:
      "Developed responsive websites and web applications for various clients. Collaborated with designers to implement pixel-perfect UIs.",
    skills: ["JavaScript", "Vue.js", "CSS", "PHP"],
  },
]

const internships = [
  {
    title: "Software Engineering Intern",
    company: "BigTech Inc.",
    period: "Summer 2018",
    description:
      "Developed internal tooling that automated manual processes, saving 10+ hours per week for the engineering team.",
    skills: ["Python", "React", "Docker"],
  },
]

const academicProjects = [
  {
    title: "Distributed File System",
    context: "Graduate Capstone Project",
    period: "2019",
    description:
      "Designed and implemented a fault-tolerant distributed file system using Raft consensus algorithm. Achieved 99.9% uptime in testing.",
    skills: ["Go", "gRPC", "Distributed Systems"],
  },
  {
    title: "Machine Learning Image Classifier",
    context: "AI/ML Course Project",
    period: "2018",
    description:
      "Built a CNN-based image classifier achieving 94% accuracy on CIFAR-10 dataset. Implemented data augmentation techniques.",
    skills: ["Python", "TensorFlow", "Computer Vision"],
  },
]

const personalProjects = [
  {
    title: "Open Source UI Library",
    period: "2023 - Present",
    description:
      "Maintain a React component library with 500+ GitHub stars. Focus on accessibility and developer experience.",
    skills: ["React", "TypeScript", "Storybook"],
    link: "https://github.com",
  },
  {
    title: "Personal Finance Tracker",
    period: "2022",
    description:
      "Built a full-stack budgeting app with bank integration. Used by 200+ active users for expense tracking.",
    skills: ["Next.js", "Prisma", "Plaid API"],
  },
]

export function ExperienceSection() {
  return (
    <section id="experience">
      <h2 className="mb-8 text-2xl font-semibold tracking-tight text-foreground">
        Experience
      </h2>

      {/* Work Experience */}
      <div className="mb-12">
        <h3 className="mb-6 text-lg font-medium text-foreground">
          Work Experience
        </h3>
        <div className="space-y-8">
          {workExperience.map((job, index) => (
            <ExperienceCard key={index} {...job} />
          ))}
        </div>
      </div>

      {/* Internships */}
      <div className="mb-12">
        <h3 className="mb-6 text-lg font-medium text-foreground">Internships</h3>
        <div className="space-y-8">
          {internships.map((internship, index) => (
            <ExperienceCard key={index} {...internship} />
          ))}
        </div>
      </div>

      {/* Academic Projects */}
      <div className="mb-12">
        <h3 className="mb-6 text-lg font-medium text-foreground">
          Academic Projects
        </h3>
        <div className="space-y-8">
          {academicProjects.map((project, index) => (
            <ExperienceCard
              key={index}
              title={project.title}
              company={project.context}
              period={project.period}
              description={project.description}
              skills={project.skills}
            />
          ))}
        </div>
      </div>

      {/* Personal Projects */}
      <div>
        <h3 className="mb-6 text-lg font-medium text-foreground">
          Personal & Hobby Projects
        </h3>
        <div className="space-y-8">
          {personalProjects.map((project, index) => (
            <ExperienceCard
              key={index}
              title={project.title}
              period={project.period}
              description={project.description}
              skills={project.skills}
              link={project.link}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function ExperienceCard({
  title,
  company,
  companyUrl,
  period,
  description,
  skills,
  link,
}: {
  title: string
  company?: string
  companyUrl?: string
  period: string
  description: string
  skills: string[]
  link?: string
}) {
  return (
    <div className="group relative border-l-2 border-border pl-6">
      <div className="absolute -left-[9px] top-0 h-4 w-4 rounded-full border-2 border-primary bg-background" />
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h4 className="font-medium text-foreground">
            {link ? (
              <Link
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-primary"
              >
                {title}
                <ExternalLink className="h-3 w-3" />
              </Link>
            ) : (
              title
            )}
          </h4>
          {company && (
            <p className="text-sm text-primary">
              {companyUrl ? (
                <Link
                  href={companyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  {company}
                </Link>
              ) : (
                company
              )}
            </p>
          )}
        </div>
        <span className="text-sm text-muted-foreground">{period}</span>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        {description}
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        {skills.map((skill) => (
          <Badge
            key={skill}
            variant="outline"
            className="text-xs"
          >
            {skill}
          </Badge>
        ))}
      </div>
    </div>
  )
}
