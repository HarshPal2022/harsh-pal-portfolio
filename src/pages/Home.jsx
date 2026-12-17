import { Hero, AboutSection, SkillsGrid, ExperienceTimeline, EducationTimeline, CertificationsList, ContactCTA } from '../components/HomeSections.jsx';
import { Section, TransitionLink, ProjectGrid } from '../components/ui.jsx';
import { projects } from '../data/projects.js';

const featured = projects.filter((project) => project.featured).sort((a, b) => a.order - b.order);

export default function Home() {
  return (
    <>
      <Hero />
      <AboutSection />
      <SkillsGrid />
      <Section id="featured-projects" title="Featured projects" action={<TransitionLink to="/projects" className="text-sm font-medium text-accent-light dark:text-accent-dark underline-hover">View all →</TransitionLink>}>
        <ProjectGrid projects={featured} />
      </Section>
      <ExperienceTimeline />
      <EducationTimeline />
      <CertificationsList />
      <ContactCTA />
    </>
  );
}
