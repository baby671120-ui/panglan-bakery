import { works, workCategories } from '@/lib/site-content'
import { SectionHeading } from '@/components/section-heading'
import { WorksGallery } from '@/components/works-gallery'

export function WorksSection() {
  return (
    <section id="works" aria-labelledby="works-title" className="px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-10">
        <SectionHeading eyebrow="Works & Learning" title="精選作品／學習經歷" id="works-title" />
        <WorksGallery works={works} categories={[...workCategories]} />
      </div>
    </section>
  )
}
