import { createFileRoute } from '@tanstack/react-router'
import { wedding } from '@/config/wedding'
import { ArchClipDefs } from '@/components/invitation/arch-frame'
import { Chrome } from '@/components/invitation/chrome'
import { Hero } from '@/components/invitation/hero'
import { InvitationSection, PersonSection } from '@/components/invitation/intro-sections'
import { AashirwadSection, CountdownSection, DaySection } from '@/components/invitation/celebration-sections'
import { ClosingSection, FamilySection } from '@/components/invitation/closing-sections'
import { MusicProvider } from '@/components/invitation/music'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return (
    <MusicProvider>
      <ArchClipDefs />
      <a href="#invitation" className="skip-link">
        Skip to invitation
      </a>
      <Chrome />
      <main className="invite">
        <Hero />
        <InvitationSection />
        {/* The bride is always introduced before the groom. */}
        <PersonSection person={wedding.bride} id="bride" variant="bride" />
        <PersonSection person={wedding.groom} id="groom" variant="groom" />
        <CountdownSection />
        <DaySection day="day1" />
        <DaySection day="day2" />
        <AashirwadSection />
        <FamilySection />
        <ClosingSection />
      </main>
    </MusicProvider>
  )
}
