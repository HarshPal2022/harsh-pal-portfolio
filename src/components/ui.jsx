import { useNavigate } from 'react-router-dom';
import { IconArrowRight } from '@tabler/icons-react';

import { asset } from '../utils.js';

export function TransitionLink({ to, children, onClick, ...props }) {
  const navigate = useNavigate();
  function handleClick(event) {
    onClick?.(event);
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || props.target === '_blank') return;
    event.preventDefault();
    const go = () => navigate(to);
    if (document.startViewTransition && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.startViewTransition(go);
    } else {
      go();
    }
  }
  return <a href={to} onClick={handleClick} {...props}>{children}</a>;
}

export function Section({ id, title, children, action, className = '' }) {
  return (
    <section id={id} className={`section section-divider ${className}`}>
      <div className="section-heading">
        <h2 className="h2">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

export function Tags({ items, className = '' }) {
  return <div className={`flex flex-wrap gap-2 ${className}`}>{items.map((item) => <span key={item} className="tag">{item}</span>)}</div>;
}

export function BulletList({ items, className = '', marked = true }) {
  return (
    <ul className={`space-y-2 text-sm text-ink-600 dark:text-ink-300 ${className}`}>
      {items.map((item) => (
        <li key={item} className={marked ? 'flex gap-2' : ''}>
          {marked && <span className="text-accent-light dark:text-accent-dark shrink-0" aria-hidden="true">▹</span>}{item}
        </li>
      ))}
    </ul>
  );
}

export function ProjectImage({ project, className = '', loading = 'lazy' }) {
  return <img src={asset(project.cover)} alt={project.coverAlt || `${project.title} project preview`} loading={loading} className={className} />;
}

export function ProjectGrid({ projects }) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {projects.map((project) => (
        <TransitionLink key={project.slug} to={`/projects/${project.slug}`} className="card glow-card overflow-hidden group flex flex-col" data-reveal>
          <div className="aspect-16/10 overflow-hidden border-b border-ink-200 dark:border-ink-700 bg-ink-50 dark:bg-ink-800">
            <ProjectImage project={project} className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-300" />
          </div>
          <div className="p-5 flex flex-col flex-1">
            <h3 className="font-display font-semibold text-base mb-2 group-hover:text-accent-light dark:group-hover:text-accent-dark transition-colors">{project.title}</h3>
            <p className="text-sm text-ink-600 dark:text-ink-400 mb-4">{project.summary}</p>
            <Tags items={project.tech.slice(0, 4)} className="mt-auto" />
            <span className="mt-4 flex items-center gap-1.5 text-sm font-medium text-accent-light dark:text-accent-dark">View case study <IconArrowRight size={16} aria-hidden="true" /></span>
          </div>
        </TransitionLink>
      ))}
    </div>
  );
}
