import type { Metadata } from "next"
import { ProfileHeader } from "@/components/profile/profile-header"
import { AboutSection } from "@/components/profile/about-section"
import { SkillsSection } from "@/components/profile/skills-section"
import { EducationSection } from "@/components/profile/education-section"

export const metadata: Metadata = {
  title: "Profile | Kurt Jakes Andrei Butay",
  description: "Full-stack developer and IT student with expertise in modern web technologies and mobile development.",
}

export default function ProfilePage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <ProfileHeader />
      <div className="mt-16 space-y-20">
        <AboutSection />
        <SkillsSection />
        <EducationSection />
      </div>
    </div>
  )
}
