'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Expand, ImageIcon } from 'lucide-react'
import type { Work, WorkCategoryId } from '@/lib/site-content'
import { WorkLightbox } from '@/components/work-lightbox'
import { cn } from '@/lib/utils'

type Category = { id: WorkCategoryId; label: string }
type Filter = WorkCategoryId | 'all'

export function WorksGallery({ works, categories }: { works: Work[]; categories: Category[] }) {
  const [filter, setFilter] = useState<Filter>('all')
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const visibleWorks = filter === 'all' ? works : works.filter((work) => work.category === filter)
  const labelFor = (id: WorkCategoryId) => categories.find((category) => category.id === id)?.label ?? ''
  const tabs: { id: Filter; label: string }[] = [{ id: 'all', label: '全部作品' }, ...categories]

  return (
    <div className="flex flex-col gap-8">
      <div
        role="group"
        aria-label="作品分類"
        className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:flex-wrap md:justify-center md:px-0"
      >
        {tabs.map((tab) => {
          const active = filter === tab.id
          return (
            <button
              key={tab.id}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(tab.id)}
              className={cn(
                'shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
                active
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-card text-foreground ring-1 ring-border hover:bg-secondary',
              )}
            >
              {tab.label}
            </button>
          )
        })}
      </div>

      {visibleWorks.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-2xl bg-card px-6 py-16 text-center ring-1 ring-border">
          <ImageIcon className="size-8 text-accent" aria-hidden="true" />
          <p className="font-serif text-xl font-bold text-primary">作品照片整理中</p>
          <p className="max-w-sm text-sm leading-relaxed text-pretty text-muted-foreground md:text-base">
            這個分類的作品正在拍攝與整理，很快就會和大家分享，敬請期待。
          </p>
        </div>
      ) : (
        <ul className="columns-1 gap-6 sm:columns-2 lg:columns-3 lg:gap-8">
          {visibleWorks.map((work, index) => (
            <li key={work.image} className="mb-6 break-inside-avoid lg:mb-8">
              <article className="flex flex-col overflow-hidden rounded-2xl bg-card shadow-sm ring-1 ring-border">
                <button
                  type="button"
                  onClick={() => setOpenIndex(index)}
                  aria-label={`放大檢視：${work.title}`}
                  className="group relative block bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                >
                  <Image
                    src={work.image}
                    alt={work.alt}
                    width={work.width}
                    height={work.height}
                    sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                    className="h-auto w-full"
                  />
                  <span className="absolute right-3 bottom-3 flex items-center gap-1 rounded-full bg-card/90 px-3 py-1 text-xs font-medium text-primary opacity-90 shadow-sm transition-opacity group-hover:opacity-100">
                    <Expand className="size-3.5" aria-hidden="true" />
                    放大
                  </span>
                </button>
                <div className="flex flex-col gap-2 p-6">
                  <p className="text-xs font-medium tracking-widest text-accent">{labelFor(work.category)}</p>
                  <h3 className="font-serif text-xl font-bold text-primary">{work.title}</h3>
                  <p className="text-sm leading-relaxed text-pretty text-muted-foreground md:text-base">
                    {work.description}
                  </p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      )}

      <WorkLightbox
        works={visibleWorks}
        index={openIndex}
        onIndexChange={setOpenIndex}
        onClose={() => setOpenIndex(null)}
      />
    </div>
  )
}
