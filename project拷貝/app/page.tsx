import { SiteHeader } from '@/components/site-header'
import { HeroSection } from '@/components/hero-section'
import { AboutSection } from '@/components/about-section'
import { WorksSection } from '@/components/works-section'
import { ContactSection } from '@/components/contact-section'
import { brand } from '@/lib/site-content'

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <AboutSection />
        <WorksSection />
        <ContactSection />
      </main>
      <footer className="border-t border-border px-5 py-8 text-center text-sm text-muted-foreground">
        {`© ${new Date().getFullYear()} ${brand.name}・用甜點記錄每一份幸福`}
      </footer>
    </>
  )
}
