import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { TransitionLink } from './ui.jsx';
import { asset } from '../utils.js';
import { IconSun, IconMoon, IconDownload, IconMenu2, IconX, IconBrandGithub, IconBrandLinkedin, IconBrandGmail } from '@tabler/icons-react';

const links = [
  { hash: 'about', label: 'About' },
  { hash: 'experience', label: 'Experience' },
  { href: '/projects', label: 'Projects' },
  { hash: 'contact', label: 'Contact' }
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains('dark'));
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try { localStorage.setItem('theme', isDark ? 'dark' : 'light'); } catch { /* Storage may be disabled. */ }
  }, [isDark]);

  const goToHash = (hash) => (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    setMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/#' + hash);
    } else {
      document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-white/80 dark:bg-ink-950/80 border-b border-ink-200 dark:border-ink-800">
      <nav className="section py-0! flex items-center justify-between h-16">
        <TransitionLink to="/" style={{ viewTransitionName: 'nav-logo' }} className="font-display font-semibold text-lg">
          Harsh<span className="text-accent-light dark:text-accent-dark">.</span>
        </TransitionLink>

        <ul className="hidden md:flex items-center gap-8 text-sm font-medium">
          {links.map((l) =>
            l.href ? (
              <li key={l.label}>
                <TransitionLink to={l.href} className="underline-hover hover:text-accent-light dark:hover:text-accent-dark transition-colors">{l.label}</TransitionLink>
              </li>
            ) : (
              <li key={l.label}>
                <a href={`/#${l.hash}`} onClick={goToHash(l.hash)} className="underline-hover hover:text-accent-light dark:hover:text-accent-dark transition-colors">{l.label}</a>
              </li>
            )
          )}
        </ul>

        <div className="flex items-center gap-3">
          <button
            type="button" aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"} title={isDark ? "Light mode" : "Dark mode"} aria-pressed={isDark}
            onClick={() => setIsDark((d) => !d)}
            className="h-9 w-9 grid place-items-center rounded-lg border border-ink-200 dark:border-ink-700 hover:border-accent-light dark:hover:border-accent-dark transition-colors"
          >
            {isDark ? <IconSun size={20} aria-hidden="true" /> : <IconMoon size={20} aria-hidden="true" />}
          </button>
          <a href={asset("resume.pdf")} download className="hidden! sm:inline-flex! btn-secondary py-2!">
            <IconDownload size={18} aria-hidden="true" /> Resume
          </a>
          <button onClick={() => setMenuOpen((m) => !m)} className="md:hidden h-9 w-9 grid place-items-center" type="button" aria-expanded={menuOpen} aria-controls="mobile-menu" aria-label={menuOpen ? "Close menu" : "Open menu"}>
            {menuOpen ? <IconX size={22} aria-hidden="true" /> : <IconMenu2 size={22} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <ul id="mobile-menu" className="md:hidden flex flex-col gap-1 px-6 pb-4 text-sm font-medium">
          {links.map((l) => (
            <li key={l.label}>
              {l.href ? (
                <TransitionLink to={l.href} onClick={() => setMenuOpen(false)} className="block py-2">{l.label}</TransitionLink>
              ) : (
                <a href={`/#${l.hash}`} onClick={goToHash(l.hash)} className="block py-2">{l.label}</a>
              )}
            </li>
          ))}
          <li><a href={asset("resume.pdf")} download className="block py-2">Resume</a></li>
        </ul>
      )}
    </header>
  );
}

const socials = [
  { href: 'mailto:harshpal0407@gmail.com', Icon: IconBrandGmail, label: 'Gmail' },
  { href: 'https://www.linkedin.com/in/harshpal-8b0b81257/', Icon: IconBrandLinkedin, label: 'LinkedIn' },
  { href: 'https://github.com/HarshPal2022', Icon: IconBrandGithub, label: 'GitHub' }
];

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-ink-200 dark:border-ink-800">
      <div className="section py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-ink-600 dark:text-ink-400">&copy; {year} Harsh Pal. Built with React & Tailwind CSS.</p>
        <div className="flex items-center gap-3">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              aria-label={s.label} title={s.label}
              target={s.href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              className="h-9 w-9 grid place-items-center rounded-lg border border-ink-200 dark:border-ink-700 hover:border-accent-light dark:hover:border-accent-dark hover:text-accent-light dark:hover:text-accent-dark transition-colors"
            >
              <s.Icon size={20} stroke={1.8} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
