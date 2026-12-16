import Image from 'next/image'
import { MessageCircleHeart as Facebook, Mail, Send } from 'lucide-react'
import { contact } from '@/lib/site-content'
import { SectionHeading } from '@/components/section-heading'

export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="px-5 pb-20 md:px-8 md:pb-28">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-10 rounded-3xl bg-primary px-6 py-14 text-primary-foreground md:px-16 md:py-20">
        <div className="flex flex-col items-center gap-3 text-center">
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-accent">Contact</p>
          <h2 id="contact-title" className="font-serif text-3xl font-bold text-balance md:text-4xl">
            {contact.heading}
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-pretty text-primary-foreground/80">
            {contact.description}
          </p>
        </div>

        <dl className="grid w-full gap-4 md:grid-cols-2">
          <div className="flex items-center gap-4 rounded-2xl bg-primary-foreground/10 p-5">
            <Facebook className="size-6 shrink-0 text-accent" aria-hidden="true" />
            <div className="flex min-w-0 flex-col gap-1">
              <dt className="text-sm text-primary-foreground/70">Facebook 粉絲專頁</dt>
              <dd>
                <a
                  href={contact.facebook.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium underline-offset-4 hover:underline"
                >
                  {contact.facebook.label}
                  <span className="sr-only">（另開新視窗）</span>
                </a>
              </dd>
            </div>
          </div>
          <div className="flex items-center gap-4 rounded-2xl bg-primary-foreground/10 p-5">
            <Mail className="size-6 shrink-0 text-accent" aria-hidden="true" />
            <div className="flex min-w-0 flex-col gap-1">
              <dt className="text-sm text-primary-foreground/70">Email</dt>
              <dd>
                <a
                  href={`mailto:${contact.email}`}
                  className="break-all font-medium underline-offset-4 hover:underline"
                >
                  {contact.email}
                </a>
              </dd>
            </div>
          </div>
        </dl>

        <figure className="flex w-full max-w-xs flex-col items-center gap-4 rounded-2xl bg-card p-6 text-card-foreground">
          <Image
            src="/images/facebook-qr.png"
            alt="胖蘭烘焙 Facebook 粉絲專頁 QR Code"
            width={320}
            height={320}
            unoptimized
            className="size-52 rounded-xl border-2 border-primary bg-card p-2"
          />
          <figcaption className="text-center text-sm font-medium leading-relaxed text-pretty">
            掃描 QR Code，追蹤胖蘭烘焙 Facebook 粉絲專頁
          </figcaption>
        </figure>

        <a
          href={`mailto:${contact.email}?subject=${encodeURIComponent('胖蘭烘焙｜甜點詢問')}`}
          className="inline-flex items-center gap-2 rounded-full bg-accent px-8 py-3 text-base font-medium text-accent-foreground transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
        >
          <Send className="size-4" aria-hidden="true" />
          聯絡我
        </a>
      </div>
    </section>
  )
}
