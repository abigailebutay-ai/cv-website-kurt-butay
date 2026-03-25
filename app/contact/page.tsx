import type { Metadata } from "next"
import Link from "next/link"
import { Github, Linkedin, Mail, MapPin, Twitter } from "lucide-react"
import { ContactForm } from "@/components/contact/contact-form"

export const metadata: Metadata = {
  title: "Contact | Kurt Jakes Andrei Butay",
  description: "Get in touch with me for collaboration, projects, or just to say hello.",
}

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "kjabutay03@gmail.com",
    href: "mailto:kjabutay03@gmail.com",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Tuguegarao City, Cagayan, Philippines",
    href: null,
  },
]

const socialLinks = [
  {
    icon: Github,
    label: "GitHub",
    value: "@abigailebutay",
    href: "https://github.com/abigailebutay",
  },

]

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <div className="mb-12">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Get in Touch
        </h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          Have a question or want to work together? Feel free to reach out. 
          I&apos;m always open to discussing new projects and opportunities.
        </p>
      </div>

      <div className="grid gap-12 lg:grid-cols-2">
        {/* Contact Form */}
        <div>
          <h2 className="mb-6 text-lg font-medium text-foreground">
            Send a Message
          </h2>
          <ContactForm />
        </div>

        {/* Contact Info */}
        <div>
          <h2 className="mb-6 text-lg font-medium text-foreground">
            Contact Information
          </h2>
          
          <div className="mb-8 space-y-4">
            {contactInfo.map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-4 rounded-lg border border-border bg-card p-4"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  <item.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{item.label}</p>
                  {item.href ? (
                    <Link
                      href={item.href}
                      className="font-medium text-foreground hover:text-primary"
                    >
                      {item.value}
                    </Link>
                  ) : (
                    <p className="font-medium text-foreground">{item.value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          <h2 className="mb-6 text-lg font-medium text-foreground">
            Social Links
          </h2>
          <div className="space-y-4">
            {socialLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-lg border border-border bg-card p-4 transition-colors hover:border-primary/50"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  <item.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{item.label}</p>
                  <p className="font-medium text-foreground">{item.value}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
