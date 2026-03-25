import { BookOpen, Lightbulb } from "lucide-react"
import { Badge } from "@/components/ui/badge"

const currentlyLearning = [
  "Rust for WebAssembly",
  "AI/ML with LangChain",
  "System Design Patterns",
  "Web3 & Smart Contracts",
]

const futureProjects = [
  {
    title: "AI Code Review Tool",
    description: "An automated code review assistant using LLMs to provide contextual feedback.",
  },
  {
    title: "Accessibility Testing Framework",
    description: "Open-source tool to automate WCAG compliance testing for React applications.",
  },
  {
    title: "Real-time Collaboration Editor",
    description: "A collaborative document editor with CRDT-based conflict resolution.",
  },
]

export function CurrentlyLearning() {
  return (
    <section id="learning">
      <div className="grid gap-8 lg:grid-cols-2">
        {/* Currently Learning */}
        <div className="rounded-lg border border-border bg-card p-6">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
              <BookOpen className="h-5 w-5 text-primary" />
            </div>
            <h2 className="text-lg font-semibold text-foreground">
              Currently Learning
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {currentlyLearning.map((item) => (
              <Badge key={item} variant="secondary">
                {item}
              </Badge>
            ))}
          </div>
        </div>

        {/* Future Project Ideas */}
        <div className="rounded-lg border border-border bg-card p-6">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
              <Lightbulb className="h-5 w-5 text-primary" />
            </div>
            <h2 className="text-lg font-semibold text-foreground">
              Future Project Ideas
            </h2>
          </div>
          <div className="space-y-4">
            {futureProjects.map((project, index) => (
              <div key={index}>
                <h3 className="text-sm font-medium text-foreground">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {project.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
