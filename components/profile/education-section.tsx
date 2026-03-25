import { Badge } from "@/components/ui/badge"

const education = [
  {
    degree: "Bachelor of Science in Information Technology",
    school: "St. Paul University Philippines",
    period: "2023 - Present",
    description:
      "Currently pursuing BSIT degree, focusing on software development, database management, and IT systems.",
    courses: [
      "Web Development",
      "Database Systems",
      "Software Engineering",
      "Mobile Application Development",
    ],
  },
  {
    degree: "High School Diploma (STEM)",
    school: "Cagayan National High School",
    period: "2017 - 2023",
    description:
      "Completed STEM track with focus on science, technology, engineering, and mathematics.",
    courses: [
      "Mathematics",
      "Physics",
      "Chemistry",
      "Computer Science",
    ],
  },
  {
    degree: "Elementary Education",
    school: "Libag Elementary School",
    period: "2010 - 2017",
    description:
      "Completed primary education with strong foundation in basic subjects.",
    courses: [
      "English",
      "Mathematics",
      "Science",
      "Filipino",
    ],
  },
]

export function EducationSection() {
  return (
    <section id="education">
      <h2 className="mb-8 text-2xl font-semibold tracking-tight text-foreground">
        Education
      </h2>

      {/* Degrees */}
      <div className="mb-12 space-y-8">
        {education.map((edu, index) => (
          <div
            key={index}
            className="rounded-lg border border-border bg-card p-6"
          >
            <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h3 className="font-medium text-foreground">{edu.degree}</h3>
                <p className="text-sm text-primary">{edu.school}</p>
              </div>
              <span className="text-sm text-muted-foreground">{edu.period}</span>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">{edu.description}</p>
            <div className="mt-4">
              <p className="mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Key Courses
              </p>
              <div className="flex flex-wrap gap-2">
                {edu.courses.map((course) => (
                  <Badge key={course} variant="secondary" className="text-xs">
                    {course}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
