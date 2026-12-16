type SectionHeadingProps = {
  eyebrow: string
  title: string
  id?: string
  align?: 'center' | 'left'
}

export function SectionHeading({ eyebrow, title, id, align = 'center' }: SectionHeadingProps) {
  const alignment = align === 'center' ? 'items-center text-center' : 'items-start text-left'
  return (
    <div className={`flex flex-col gap-3 ${alignment}`}>
      <p className="flex items-center gap-3 text-sm font-medium uppercase tracking-[0.25em] text-muted-foreground">
        <span className="h-0.5 w-6 rounded-full bg-accent" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 id={id} className="font-serif text-3xl font-bold text-balance text-primary md:text-4xl">
        {title}
      </h2>
    </div>
  )
}
