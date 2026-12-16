import Image from 'next/image'
import { ArrowDown } from 'lucide-react'
import { brand, hero } from '@/lib/site-content'

export function HeroSection() {
  return (
    <section id="home" className="px-5 pb-20 pt-14 md:px-8 md:pb-28 md:pt-20">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-12 md:flex-row md:justify-between">
        <div className="flex max-w-xl flex-col items-center gap-6 text-center md:items-start md:text-left">
          <p className="rounded-full bg-secondary px-4 py-1 text-sm font-medium tracking-widest text-primary">
            Handmade Bakery Portfolio
          </p>
          <h1 className="flex flex-col gap-3 font-serif text-primary">
            <span className="text-5xl font-bold tracking-wide md:text-6xl">{hero.title}</span>
            <span className="text-2xl font-medium text-balance text-foreground md:text-3xl">
              用甜點記錄
              <span className="text-primary underline decoration-accent decoration-4 underline-offset-8">每一份幸福</span>
            </span>
          </h1>
          <p className="text-base leading-relaxed text-pretty text-muted-foreground md:text-lg">
            {hero.subtitle}
          </p>
          <a
            href={hero.cta.href}
            className="mt-2 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 text-base font-medium text-primary-foreground transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            {hero.cta.label}
            <ArrowDown className="size-4" aria-hidden="true" />
          </a>
        </div>

        <div className="relative">
          <div className="flex size-64 items-center justify-center rounded-full bg-card p-6 shadow-sm ring-8 ring-secondary md:size-96">
            <Image
              src={brand.logo}
              alt="胖蘭烘焙 Logo：戴廚師帽、穿圍裙的小象"
              width={1300}
              height={1260}
              priority
              className="size-full object-contain p-4 mix-blend-multiply"
            />
          </div>
          <span className="absolute -bottom-2 right-4 rounded-full bg-accent px-4 py-1.5 text-sm font-medium text-accent-foreground shadow-sm md:right-10">
            手作・有溫度
          </span>
        </div>
      </div>
    </section>
  )
}
