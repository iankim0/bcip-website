import Nav from "@/app/components/Nav"
import HeroSection from "@/app/components/HeroSection"
import WhoWeAreSection from "@/app/components/WhoWeAreSection"
import BoardSection from "@/app/components/BoardSection"
import EventsSection from "@/app/components/EventsSection"
import ContactSection from "@/app/components/ContactSection"
import LoginSection from "@/app/components/LoginSection"

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <HeroSection />
        <WhoWeAreSection />
        <BoardSection />
        <EventsSection />
        <ContactSection />
        <LoginSection />
      </main>
    </>
  )
}
