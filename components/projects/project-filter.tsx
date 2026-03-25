"use client"

import * as React from "react"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

const categories = [
  "All",
  "Web Application",
  "Open Source",
  "Personal Project",
]

export function ProjectFilter() {
  const [activeCategory, setActiveCategory] = React.useState("All")

  return (
    <div className="mb-8 flex flex-wrap gap-2">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => setActiveCategory(category)}
          className="focus:outline-none"
        >
          <Badge
            variant={activeCategory === category ? "default" : "outline"}
            className={cn(
              "cursor-pointer transition-colors",
              activeCategory === category
                ? "bg-primary text-primary-foreground"
                : "hover:bg-secondary"
            )}
          >
            {category}
          </Badge>
        </button>
      ))}
    </div>
  )
}
