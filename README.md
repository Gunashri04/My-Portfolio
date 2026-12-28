# Gunashri V I — Developer Portfolio

Personal portfolio website built with React.js, Vite, Tailwind CSS, React Router, Motion for React, Lucide React, and EmailJS.

## Project Structure

```text
public/
  assets/
    gunashri-profile.jpg       # Profile photo (Hero & About Me)
    Gunashri_V_I_Resume.pdf    # Downloadable 1-page resume PDF
  favicon.svg                  # Initials favicon
src/
  data/                        # All portfolio content separated from UI
    profileData.js             # Personal details, bio, education, certifications
    experienceData.js          # Internship experience entries
    skillsData.js              # Technical skill categories
    projectsData.js            # All 9 documented projects & filter categories
  components/
    icons/
      BrandIcons.jsx           # GitHub & LinkedIn SVG icons
    layout/                    # Shared site chrome and helpers
      Navbar.jsx               # Sticky header, navigation links, Download CV
      Footer.jsx               # "Let's Work Together" banner & footer
      SectionHeader.jsx        # Uppercase label + section heading
      ScrollToTop.jsx          # Route & hash scroll behavior
    sections/                  # Modular Home page sections
      HeroSection.jsx
      AboutSection.jsx
      EducationSection.jsx
      SkillsSection.jsx
      CertificationsSection.jsx
      ContactSection.jsx
  pages/
    HomePage.jsx               # Home view (Hero -> About -> Education -> Skills -> Certifications -> Contact)
    ProjectsPage.jsx           # Dedicated Projects view with category filters & 9 project cards
    ExperiencePage.jsx         # Dedicated Internships / Experience view with status filters & 5 internships
  App.jsx                      # Router & Motion configuration
  main.jsx                     # React entry point
  index.css                    # Tailwind CSS v4 theme tokens & base styles
```

## Local Development

```bash
npm install
npm run dev
```

## Build for Production

```bash
npm run build
npm run preview
```

## EmailJS Setup (Optional)

1. Copy `.env.example` to `.env`.
2. Fill in `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY`.
3. Restart `npm run dev` (or add the same environment variables in Vercel Project Settings).
