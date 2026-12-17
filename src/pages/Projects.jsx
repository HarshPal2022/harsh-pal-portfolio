import { useState } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { IconArrowLeft, IconBrandGithub, IconExternalLink } from '@tabler/icons-react';
import { TransitionLink, ProjectGrid, ProjectImage, Tags, BulletList } from '../components/ui.jsx';
import { projects } from '../data/projects.js';

const sorted = [...projects].sort((a, b) => a.order - b.order);
const categoryLabels = { 'ml-data': 'ML & data', automation: 'Automation', web: 'Web' };
const categories = ['all', ...new Set(sorted.map((project) => project.category))];

export default function Projects() {
  const [filter, setFilter] = useState('all');
  const visible = filter === 'all' ? sorted : sorted.filter((project) => project.category === filter);

  return (
    <section className="section">
      <h1 className="font-display text-3xl md:text-4xl font-semibold tracking-tight mb-3">Projects</h1>
      <p className="text-ink-600 dark:text-ink-400 max-w-2xl mb-6">
        A selection of data, machine learning and full-stack projects. Each includes an overview, approach and lessons learned.
      </p>
      {categories.length > 2 && (
        <div className="flex flex-wrap gap-2 mb-6" aria-label="Filter projects">
          {categories.map((key) => (
            <button key={key} type="button" aria-pressed={filter === key} onClick={() => setFilter(key)} className={`tag cursor-pointer transition-colors ${filter === key ? 'bg-accent-light! dark:bg-accent-dark! text-white! dark:text-ink-950! border-transparent!' : ''}`}>
              {key === 'all' ? 'All' : categoryLabels[key] || key}
            </button>
          ))}
        </div>
      )}
      <ProjectGrid projects={visible} />
    </section>
  );
}

function DetailList({ title, items, marked = false }) {
  if (!items?.length) return null;
  return <section><h2 className="font-display font-semibold text-lg mb-3">{title}</h2><BulletList items={items} marked={marked} /></section>;
}

export function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);
  if (!project) return <Navigate to="/projects" replace />;

  const { title, tech, github, demo, description, features, challenges, learnings } = project;

  return (
    <article className="section max-w-3xl! space-y-7">
      <TransitionLink to="/projects" className="text-sm text-ink-500 dark:text-ink-400 hover:text-accent-light dark:hover:text-accent-dark flex items-center gap-1.5 w-fit">
        <IconArrowLeft size={18} aria-hidden="true" /> All projects
      </TransitionLink>
      <header>
        <h1 className="font-display text-3xl md:text-4xl font-semibold tracking-tight mb-4">{title}</h1>
        <Tags items={tech} />
        {(github && github !== '#' || demo && demo !== '#') && (
          <div className="flex flex-wrap gap-3 mt-5">
            {github && github !== '#' && <a href={github} target="_blank" rel="noopener noreferrer" className="btn-secondary"><IconBrandGithub size={18} aria-hidden="true" /> View code</a>}
            {demo && demo !== '#' && <a href={demo} target="_blank" rel="noopener noreferrer" className="btn-primary"><IconExternalLink size={18} aria-hidden="true" /> Live demo</a>}
          </div>
        )}
      </header>
      <div className="rounded-xl overflow-hidden border border-ink-200 dark:border-ink-700 bg-ink-50 dark:bg-ink-800">
        <ProjectImage project={project} loading="eager" className="w-full h-auto" />
      </div>
      <div className="text-ink-600 dark:text-ink-300 leading-relaxed space-y-4">
        {description.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
      <DetailList title="Key features" items={features} marked />
      <div className="grid md:grid-cols-2 gap-6">
        <DetailList title="Challenges" items={challenges} />
        <DetailList title="Key learnings" items={learnings} />
      </div>
    </article>
  );
}
