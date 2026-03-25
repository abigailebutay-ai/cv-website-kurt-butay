import Link from "next/link"
import { Github, Linkedin, Mail, MapPin, Twitter } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"

const socialLinks = [
  { href: "https://github.com/abigailebutay", icon: Github, label: "GitHub" },
  { href: "https://twitter.com", icon: Twitter, label: "Twitter" },
  { href: "mailto:kjabutay03@gmail.com", icon: Mail, label: "Email" },
]

export function ProfileHeader() {
  return (
    <section className="flex flex-col items-start gap-8 md:flex-row md:items-center">
      <Avatar className="h-32 w-32 border-4 border-primary/20">
        <AvatarImage src="/Butay.jpg" alt="Kurt Jakes Andrei Butay" />
        <AvatarFallback className="bg-primary/10 text-2xl font-semibold text-primary">
          KJA
        </AvatarFallback>
      </Avatar>

      <div className="flex-1">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Kurt Jakes Andrei Butay
        </h1>
        <p className="mt-2 text-lg font-medium text-primary">
          Full stack developer - IT student
        </p>
        <div className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4" />
          <span>Tuguegarao City, Cagayan, Philippines</span>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Button asChild>
            <Link href="/contact">Get in Touch</Link>
          </Button>
          <div className="flex items-center gap-3">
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
    </section>
  )
}
