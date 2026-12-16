import { Heart } from 'lucide-react'
import { about } from '@/lib/site-content'
import { SectionHeading } from '@/components/section-heading'

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-secondary px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-10">
        <SectionHeading eyebrow="About Me" title={about.heading} id="about-title" />

        <div className="flex flex-col gap-5 text-center text-base leading-relaxed text-pretty text-foreground/85 md:text-lg">
          {about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        <div className="flex flex-col items-center gap-4">
          <h3 className="text-sm font-medium tracking-widest text-muted-foreground">我的專長</h3>
          <ul className="flex flex-wrap justify-center gap-3">
            {about.skills.map((skill) => (
              <li
                key={skill}
                className="flex items-center gap-2 rounded-full border border-primary/20 bg-card px-5 py-2.5 text-sm font-medium text-primary md:text-base"
              >
                <Heart className="size-4 fill-accent text-accent" aria-hidden="true" />
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
