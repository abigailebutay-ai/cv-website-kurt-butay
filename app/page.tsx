import Link from "next/link"
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"

const socialLinks = [
  { href: "https://github.com/abigailebutay", icon: Github, label: "GitHub" },
  { href: "mailto:kjabutay03@gmail.com", icon: Mail, label: "Email" },
]

export default function HomePage() {
  return (
    <div className="mx-auto max-w-5xl px-6">
      <section className="flex min-h-[calc(100vh-12rem)] flex-col justify-center py-20">
        <div className="max-w-2xl">
          <p className="mb-4 text-sm font-medium tracking-wide text-primary">
            Hello, I&apos;m
          </p>
          <h1 className="mb-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            <span className="text-balance">Kurt Jakes Andrei Butay</span>
          </h1>
          <p className="mb-2 text-xl font-medium text-foreground/90 sm:text-2xl">
            Full stack developer - IT student
          </p>
          <p className="mb-8 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Passionate IT student at St. Paul University Philippines, specializing in full-stack web development and mobile apps with Flutter. Eager to create innovative solutions and contribute to the tech community.
          </p>

          <div className="mb-12 flex flex-wrap gap-4">
            <Button asChild size="lg">
              <Link href="/profile">
                View My Profile
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/projects">See My Work</Link>
            </Button>
          </div>

          <div className="flex items-center gap-6">
            {socialLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground transition-colors hover:text-primary"
                aria-label={link.label}
              >
                <link.icon className="h-5 w-5" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
