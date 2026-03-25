import { Award, Star, Trophy, Users } from "lucide-react"

const achievements = [
  {
    icon: Trophy,
    title: "Hackathon Winner",
    description: "1st place at TechCrunch Disrupt Hackathon 2023 for building an AI-powered accessibility tool.",
  },
  {
    icon: Star,
    title: "Open Source Contributor",
    description: "Top 100 contributor to React ecosystem with 50+ merged PRs across major projects.",
  },
  {
    icon: Award,
    title: "Conference Speaker",
    description: "Spoke at ReactConf 2023 and Next.js Conf about performance optimization techniques.",
  },
  {
    icon: Users,
    title: "Community Leader",
    description: "Organized local JavaScript meetups with 500+ members. Mentored 20+ junior developers.",
  },
]

export function AchievementsSection() {
  return (
    <section id="achievements">
      <h2 className="mb-6 text-2xl font-semibold tracking-tight text-foreground">
        Achievements
      </h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {achievements.map((achievement, index) => (
          <div
            key={index}
            className="flex gap-4 rounded-lg border border-border bg-card p-5"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
              <achievement.icon className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="font-medium text-foreground">{achievement.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                {achievement.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
