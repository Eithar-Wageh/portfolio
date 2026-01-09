import React from 'react'
import { HeroSection } from './sections/HeroSection'
import { AboutSection } from './sections/AboutSection'
import { SkillsSection } from './sections/SkillsSection'
import ContactSection from './sections/ContactSection'
import { EducationSection } from './sections/EducationSection'
import ProjectsSection from './sections/ProjectsSection'
import { CertificationsSection } from './sections/CertificationsSection'

export default function PortfolioContent() {
  return (
    <div>
      <HeroSection/>
      <AboutSection/>
      <EducationSection/>
      <SkillsSection/>
      <CertificationsSection/>
      <ProjectsSection/>
      <ContactSection/>
    </div>
  )
}
  