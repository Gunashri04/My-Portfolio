import HeroSection from '../components/sections/HeroSection';
import AboutSection from '../components/sections/AboutSection';
import EducationSection from '../components/sections/EducationSection';
import SkillsSection from '../components/sections/SkillsSection';
import CertificationsSection from '../components/sections/CertificationsSection';
import ContactSection from '../components/sections/ContactSection';

/**
 * Home page rendering sections in the requested order:
 * Hero (Home) -> About -> Education -> Skills -> Certifications -> Contact.
 * (Projects and Experience/Internships are displayed on their dedicated /projects and /experience pages.)
 */
export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <EducationSection />
      <SkillsSection />
      <CertificationsSection />
      <ContactSection />
    </main>
  );
}
