import { Badge } from "@/components/ui/badge"

const skillCategories = [
  {
    name: "Frontend",
    skills: ["HTML", "CSS", "JavaScript", "Next.js"],
  },
  {
    name: "Backend",
    skills: ["PHP", "Laravel", "Node.js", "MySQL"],
  },
  {
    name: "Mobile",
    skills: ["Flutter"],
  },
  {
    name: "Tools & Others",
    skills: ["Git", "Vercel", "Python"],
  },
]

export function SkillsSection() {
  return (
    <section id="skills">
      <h2 className="mb-6 text-2xl font-semibold tracking-tight text-foreground">
        Skills & Technologies
      </h2>
      <div className="grid gap-6 sm:grid-cols-2">
        {skillCategories.map((category) => (
          <div
            key={category.name}
            className="rounded-lg border border-border bg-card p-6"
          >
            <h3 className="mb-4 font-medium text-foreground">{category.name}</h3>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <Badge
                  key={skill}
                  variant="secondary"
                  className="bg-secondary text-secondary-foreground"
                >
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
