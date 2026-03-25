import Link from "next/link"
import { ExternalLink, Github } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"

interface ProjectCardProps {
  title: string
  description: string
  tags: string[]
  category: string
  liveUrl?: string
  githubUrl?: string
  featured?: boolean
}

export function ProjectCard({
  title,
  description,
  tags,
  category,
  liveUrl,
  githubUrl,
}: ProjectCardProps) {
  return (
    <Card className="group flex flex-col overflow-hidden border-border bg-card transition-colors hover:border-primary/50">
      <CardContent className="flex-1 p-5">
        <div className="mb-3">
          <Badge variant="secondary" className="text-xs">
            {category}
          </Badge>
        </div>
        <h3 className="mb-2 font-semibold text-foreground">{title}</h3>
        <p className="mb-4 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {tags.slice(0, 4).map((tag) => (
            <Badge
              key={tag}
              variant="outline"
              className="text-xs font-normal"
            >
              {tag}
            </Badge>
          ))}
        </div>
      </CardContent>
      <CardFooter className="flex gap-2 border-t border-border p-4">
        {liveUrl && (
          <Button asChild variant="default" size="sm" className="flex-1">
            <Link href={liveUrl} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="mr-1.5 h-3.5 w-3.5" />
              Live Demo
            </Link>
          </Button>
        )}
        {githubUrl && (
          <Button asChild variant="outline" size="sm" className={liveUrl ? "" : "flex-1"}>
            <Link href={githubUrl} target="_blank" rel="noopener noreferrer">
              <Github className="mr-1.5 h-3.5 w-3.5" />
              Code
            </Link>
          </Button>
        )}
      </CardFooter>
    </Card>
  )
}
