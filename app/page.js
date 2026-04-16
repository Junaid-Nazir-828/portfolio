import Nav          from '@/components/Nav'
import Hero         from '@/components/Hero'
import Projects     from '@/components/Projects'
import Experience   from '@/components/Experience'
import Tools        from '@/components/Tools'
import Contact      from '@/components/Contact'
import Footer       from '@/components/Footer'
import ScrollReveal from '@/components/ScrollReveal'

export default function Home() {
  return (
    <>
      {/* Sticky pill nav */}
      <Nav />

      {/* Scroll-reveal watcher (client, no UI) */}
      <ScrollReveal />

      <main>
        <Hero />
        <Projects />
        <Experience />
        <Tools />
        <Contact />
      </main>

      <Footer />
    </>
  )
}