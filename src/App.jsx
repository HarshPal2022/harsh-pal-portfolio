import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Navbar, Footer } from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import Projects, { ProjectDetail } from './pages/Projects.jsx';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const frame = requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView());
      return () => cancelAnimationFrame(frame);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);
  return null;
}

function useReveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) {
          target.classList.add('is-visible');
          io.unobserve(target);
        }
      });
    }, { threshold: 0.05 });
    const observe = () => {
      document.querySelectorAll('[data-reveal]:not(.will-reveal)').forEach((element) => {
        element.classList.add('will-reveal');
        io.observe(element);
      });
    };
    const mutation = new MutationObserver(observe);
    mutation.observe(document.getElementById('root'), { childList: true, subtree: true });
    observe();
    return () => { mutation.disconnect(); io.disconnect(); document.querySelectorAll('.will-reveal').forEach((el) => el.classList.remove('will-reveal')); };
  }, []);
}

export default function App() {
  useReveal();
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<ProjectDetail />} />
          <Route path="*" element={<Projects />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
