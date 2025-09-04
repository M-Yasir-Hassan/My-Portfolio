import Navbar from '@/components/Navbar'
import HeroIntro from '@/components/HeroIntro'
import AboutSection from '@/components/AboutSection'
import ProjectsSection from '@/components/ProjectsSection'
import SkillsExperience from '@/components/SkillsExperience'
import ContactForm from '@/components/ContactForm'
import Footer from '@/components/Footer'
import ServicesSection from '@/components/ServicesSection'
import AchievementsSection from '@/components/AchievementsSection'
import TestimonialsSection from '@/components/TestimonialsSection'
import BlogSection from '@/components/BlogSection'
import { Toaster } from 'sonner'

export default function HomePage() {
  return (
    <>
      <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
        <Navbar />
        
        <main className="pt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
            <section id="home" className="scroll-mt-20 min-h-screen flex items-center">
              <HeroIntro />
            </section>

            <section id="about" className="scroll-mt-20">
              <AboutSection />
            </section>

            <section id="services" className="scroll-mt-20">
              <ServicesSection />
            </section>

            <section id="projects" className="scroll-mt-20">
              <ProjectsSection />
            </section>

            <section id="skills" className="scroll-mt-20">
              <SkillsExperience />
            </section>

            <section id="achievements" className="scroll-mt-20">
              <AchievementsSection />
            </section>

            <section id="testimonials" className="scroll-mt-20">
              <TestimonialsSection />
            </section>

            <section id="blog" className="scroll-mt-20">
              <BlogSection />
            </section>

            <section id="contact" className="scroll-mt-20">
              <ContactForm />
            </section>
          </div>
        </main>

        <Footer />
      </div>
      
      <Toaster 
        position="top-right"
        richColors
        closeButton
        toastOptions={{
          className: 'bg-card border-border text-foreground',
        }}
      />
    </>
  )
}