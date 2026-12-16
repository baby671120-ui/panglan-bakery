'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { Work } from '@/lib/site-content'

type Props = {
  works: Work[]
  index: number | null
  onIndexChange: (index: number) => void
  onClose: () => void
}

export function WorkLightbox({ works, index, onIndexChange, onClose }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const work = index === null ? null : works[index]

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (work && !dialog.open) dialog.showModal()
    if (!work && dialog.open) dialog.close()
  }, [work])

  const hasMany = works.length > 1
  const go = (step: number) => {
    if (index === null) return
    onIndexChange((index + step + works.length) % works.length)
  }

  return (
    <dialog
      ref={dialogRef}
      aria-label={work ? `${work.title}（原圖）` : '作品原圖'}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      onKeyDown={(event) => {
        if (!hasMany) return
        if (event.key === 'ArrowRight') go(1)
        if (event.key === 'ArrowLeft') go(-1)
      }}
      className="m-auto max-h-none max-w-none bg-transparent p-0 backdrop:bg-foreground/80 backdrop:backdrop-blur-sm"
    >
      {work && (
        <div className="flex max-h-dvh w-screen max-w-5xl flex-col items-center gap-3 p-4 md:p-8">
          <div className="flex w-full items-center justify-between gap-4">
            <p className="font-serif text-lg font-bold text-background md:text-xl">{work.title}</p>
            <button
              type="button"
              onClick={onClose}
              aria-label="關閉原圖"
              autoFocus
              className="flex size-10 shrink-0 items-center justify-center rounded-full bg-card text-primary shadow-sm transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>

          <div className="relative flex w-full min-h-0 items-center justify-center">
            <Image
              key={work.image}
              src={work.image}
              alt={work.alt}
              width={work.width}
              height={work.height}
              sizes="(min-width: 1024px) 1024px, 100vw"
              quality={90}
              className="h-auto max-h-[calc(100dvh-9rem)] w-auto max-w-full rounded-xl bg-card object-contain shadow-lg"
            />
            {hasMany && (
              <>
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="上一張"
                  className="absolute left-2 flex size-10 items-center justify-center rounded-full bg-card/90 text-primary shadow-sm transition-colors hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <ChevronLeft className="size-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="下一張"
                  className="absolute right-2 flex size-10 items-center justify-center rounded-full bg-card/90 text-primary shadow-sm transition-colors hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <ChevronRight className="size-5" aria-hidden="true" />
                </button>
              </>
            )}
          </div>

          {hasMany && index !== null && (
            <p className="text-sm text-background/80" aria-live="polite">
              {index + 1} / {works.length}
            </p>
          )}
        </div>
      )}
    </dialog>
  )
}
