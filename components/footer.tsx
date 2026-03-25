import Link from "next/link"
import { Github, Mail } from "lucide-react"

const socialLinks = [
  { href: "https://github.com/abigailebutay-ai", icon: Github, label: "GitHub" },
  { href: "mailto:kjabutay03@gmail.com", icon: Mail, label: "Email" },
]

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-background">
      <div className="mx-auto max-w-5xl px-6 py-12">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex flex-col items-center gap-2 md:items-start">
            <p className="text-sm text-muted-foreground">
              Built with Next.js and Tailwind CSS
            </p>
            <p className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} Kurt Jakes Andrei Butay. All rights reserved.
            </p>
          </div>

          <div className="flex items-center gap-4">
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
      </div>
    </footer>
  )
}
