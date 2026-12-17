import { useState } from 'react';
import { IconArrowRight, IconCertificate, IconBrandGmail, IconPhone } from '@tabler/icons-react';
import { TransitionLink, Section, Tags, BulletList } from './ui.jsx';

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="blob w-72 h-72 bg-accent-DEFAULT -top-10 -left-10" style={{ animationDelay: '-3s' }}></div>
      <div className="blob w-80 h-80 bg-accent-lime top-24 right-0" style={{ animationDelay: '-9s' }}></div>

      <div className="section !pt-12 md:!pt-16 !pb-10 relative grid md:grid-cols-[1.2fr_0.8fr] gap-8 items-center">
        <div>
          <p className="eyebrow mb-5 flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-light dark:bg-accent-dark opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-light dark:bg-accent-dark"></span>
            </span>
            Open to internships & entry-level roles
          </p>
          <h1 style={{ viewTransitionName: 'hero-title' }} className="font-display text-4xl md:text-6xl font-semibold tracking-tight leading-[1.08]">
            Harsh Pal — building
            <span className="text-accent-light dark:text-accent-dark"> data-driven,</span> full-stack software.
          </h1>
          <p className="mt-6 text-lg text-ink-600 dark:text-ink-300 max-w-xl">
            MCA student at Amity University with hands-on experience shipping Python data
            pipelines, web scraping systems, and Flask-backed platforms.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <TransitionLink to="/projects" className="btn-primary group">
              View projects <IconArrowRight size={18} className="group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
            </TransitionLink>
            <a href="#contact" className="btn-secondary">Get in touch</a>
          </div>

          <div className="mt-8 grid grid-cols-3 max-w-sm gap-6 border-t border-ink-200 dark:border-ink-800 pt-6">
            <div><p className="font-display text-2xl font-semibold">8.56</p><p className="text-xs text-ink-500 dark:text-ink-400 mt-0.5">MCA CGPA</p></div>
            <div><p className="font-display text-2xl font-semibold">7+</p><p className="text-xs text-ink-500 dark:text-ink-400 mt-0.5">Shipped projects</p></div>
            <div><p className="font-display text-2xl font-semibold">2,500+</p><p className="text-xs text-ink-500 dark:text-ink-400 mt-0.5">Records processed</p></div>
          </div>
        </div>

        <div className="hidden md:block card bg-ink-950! border-ink-800 overflow-hidden font-mono text-[13px] leading-relaxed shadow-xl -rotate-1 hover:rotate-0 transition-transform duration-500">
          <div className="flex items-center gap-1.5 px-4 py-3 border-b border-ink-800">
            <span className="w-2.5 h-2.5 rounded-full bg-ink-700"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-ink-700"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-ink-700"></span>
            <span className="ml-2 text-ink-500 text-xs">profile.py</span>
          </div>
          <div className="p-5 text-ink-200">
            <p><span className="text-accent-dark">class</span> <span className="text-accent-lime">Developer</span>:</p>
            <p className="pl-4">name = <span className="text-accent-lime">"Harsh Pal"</span></p>
            <p className="pl-4">focus = [<span className="text-accent-lime">"Full-stack", "Data Analytics"</span>, <span className="text-accent-lime">"ML"</span>]</p>
            <p className="pl-4">stack = [<span className="text-accent-lime">"Python"</span>, <span className="text-accent-lime">"Flask"</span>,</p>
            <p className="pl-9"><span className="text-accent-lime">"Selenium"</span>, <span className="text-accent-lime">"Scikit-learn"</span>]</p>
            <p className="pl-4"><span className="text-accent-dark">def</span> <span className="text-accent-lime">is_available</span>(self):</p>
            <p className="pl-8"><span className="text-accent-dark">return</span> <span className="text-accent-dark">True</span></p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AboutSection() {
  return (
    <Section id="about" title="About">
      <div className="grid md:grid-cols-3 gap-6">
        <p className="md:col-span-2 text-ink-600 dark:text-ink-400 leading-relaxed" data-reveal>
          Hi Myself Harsh Ravikant Pal a Computer Science graduate currently pursuing an MCA, comfortable across
          the full pipeline — data collection, cleaning, exploratory analysis, feature engineering, and model
          evaluation as well as building and shipping the web applications that put that work in front of users.
          My Recent work spans a deployed NGO discovery platform built on Flask and a content-based recommendation
          engine, a credit risk analytics dashboard built with DuckDB and Streamlit, and six months
          translating UI/UX designs into production interfaces. I'm looking for a team where I can contribute to
          real-world software and data problems from day one.
        </p>
        <div className="card p-5" data-reveal>
          <dl className="space-y-3 text-sm">
            <div className="flex justify-between"><dt className="text-ink-500 dark:text-ink-400">Location</dt><dd>Navi Mumbai, India</dd></div>
            <div className="flex justify-between"><dt className="text-ink-500 dark:text-ink-400">Degree</dt><dd>MCA, Data Science</dd></div>
            <div className="flex justify-between"><dt className="text-ink-500 dark:text-ink-400">CGPA</dt><dd>8.56 (Sem 2)</dd></div>
            <div className="flex justify-between"><dt className="text-ink-500 dark:text-ink-400">Focus</dt><dd>Full-stack & ML/Data</dd></div>
          </dl>
        </div>
      </div>
    </Section>
  );
}

const groups = [
  { title: 'Languages & frameworks', items: ['Python', 'Flask', 'Java', 'JavaScript', 'SQL', 'React'] },
  { title: 'Data science & ML', items: ['Pandas', 'NumPy', 'Scikit-learn', 'TF-IDF', 'Cosine similarity', 'EDA', 'Feature engineering'] },
  { title: 'Data extraction & automation', items: ['Selenium', 'BeautifulSoup', 'AJAX handling'] },
  { title: 'Databases', items: ['MySQL', 'PostgreSQL', 'DuckDB', 'MongoDB'] },
  { title: 'Web technologies', items: ['HTML5', 'CSS3', 'Tailwind CSS', 'Responsive design'] },
  { title: 'Tools & platforms', items: ['Git', 'GitHub', 'AWS S3', 'VS Code', 'Eclipse', 'Streamlit', 'Plotly'] }
];

const marqueeItems = [...new Set(groups.flatMap((g) => g.items))];

export function SkillsGrid() {
  return (
    <Section id="skills" title="Skills & tech stack">

      <div
        className="skills-marquee relative overflow-hidden mb-6 -mx-5 sm:-mx-6 px-5 sm:px-6 py-3 border-y border-ink-200 dark:border-ink-800"
        style={{ maskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)' }}
      >
        <div className="flex gap-3 w-max marquee-track">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="tag skill-tag whitespace-nowrap" aria-hidden={i >= marqueeItems.length ? true : undefined} data-duplicate={i >= marqueeItems.length ? "true" : undefined}>{item}</span>
          ))}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {groups.map((g) => (
          <div key={g.title} className="card glow-card p-5" data-reveal>
            <h3 className="font-semibold text-base text-ink-700 dark:text-ink-200 mb-3">{g.title}</h3>
            <Tags items={g.items} className="skill-tags" />
          </div>
        ))}
      </div>
    </Section>
  );
}

const roles = [
  {
    title: 'UI/UX Development Intern',
    org: 'Astral Web Studio',
    date: 'Apr 2024 – Sep 2024',
    points: [
      'Collaborated with cross-functional design teams to implement pixel-accurate, responsive web interfaces from wireframes and mockups.',
      'Converted UI designs into fully functional web pages using HTML, CSS, JavaScript, and Tailwind CSS, improving component reusability.',
      'Conducted usability reviews and provided actionable feedback on interface feasibility, contributing to faster design iteration cycles.'
    ]
  }
];

export function ExperienceTimeline() {
  return (
    <Section id="experience" title="Experience">
      <div className="space-y-6">
        {roles.map((r) => (
          <div key={r.title} className="card glow-card p-6" data-reveal>
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
              <h3 className="font-display font-semibold text-lg">{r.title}</h3>
              <span className="text-xs text-ink-500 dark:text-ink-400">{r.date}</span>
            </div>
            <p className="text-sm text-accent-light dark:text-accent-dark mb-3">{r.org}</p>
            <BulletList items={r.points} />
          </div>
        ))}
      </div>
    </Section>
  );
}

const edu = [
  { degree: 'Master of Computer Applications (MCA) — Data Science', org: 'Amity University, Mumbai', date: '2025 – 2027 (Anticipated)', detail: 'Semester 2 CGPA: 8.56' },
  { degree: 'B.Sc. in Computer Science — Specialization in Data Science', org: 'Pillai College of Arts, Commerce and Science, Panvel', date: 'Sept 2021 - Mar 2024', detail: 'CGPA: 8.4' }
];

export function EducationTimeline() {
  return (
    <Section id="education" title="Education">
      <div className="space-y-4">
        {edu.map((e) => (
          <div key={e.degree} className="card glow-card p-5 flex flex-wrap items-baseline justify-between gap-2" data-reveal>
            <div>
              <h3 className="font-medium">{e.degree}</h3>
              <p className="text-sm text-ink-500 dark:text-ink-400">{e.org} · {e.detail}</p>
            </div>
            <span className="text-xs text-ink-500 dark:text-ink-400 whitespace-nowrap">{e.date}</span>
          </div>
        ))}
      </div>
    </Section>
  );
}

const certs = [
  'Python Programming',
  'Machine Learning Training',
  "Node.js Tutorial & Projects",
  'Graphic Design Proficiency',
  'McKinsey Forward Program'
];

export function CertificationsList() {
  return (
    <Section id="certifications" title="Certifications">
      <div className="flex flex-wrap gap-3" data-reveal>
        {certs.map((c) => (
          <span key={c} className="tag text-sm! py-2! px-4! inline-flex! items-center gap-2 hover:border-accent-light dark:hover:border-accent-dark transition-colors">
            <IconCertificate size={18} className="text-accent-light dark:text-accent-dark" aria-hidden="true" />{c}
          </span>
        ))}
      </div>
    </Section>
  );
}

function encode(data) {
  return Object.keys(data)
    .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(data[key])}`)
    .join('&');
}

export function ContactCTA() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encode({ 'form-name': 'contact', ...form })
      });
      if (!response.ok) throw new Error('Contact form submission failed');
      setStatus('sent');
      setForm({ name: '', email: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  return (
    <Section id="contact" title="Get in touch">
      <div className="grid md:grid-cols-2 gap-6">
        <div data-reveal>
          <p className="text-ink-600 dark:text-ink-400 leading-relaxed mb-6">
            I'm actively looking for software engineering, full-stack, and data/ML internship or
            entry-level opportunities. Feel free to reach out — I'll get back to you as soon as I can.
          </p>
          <div className="flex flex-col gap-3 text-sm">
            <a href="mailto:harshpal0407@gmail.com" className="flex items-center gap-2 hover:text-accent-light dark:hover:text-accent-dark">
              <IconBrandGmail size={18} aria-hidden="true" /> harshpal0407@gmail.com
            </a>
            <a href="tel:+917304303444" className="flex items-center gap-2 hover:text-accent-light dark:hover:text-accent-dark">
              <IconPhone size={18} aria-hidden="true" /> +91 73043 03444
            </a>
          </div>
        </div>

        <form name="contact" onSubmit={handleSubmit} className="card p-6 space-y-4" data-reveal>
          <div>
            <label htmlFor="name" className="block text-sm font-medium mb-1.5">Name</label>
            <input
              id="name" name="name" type="text" required placeholder="Your name"
              value={form.name} onChange={handleChange}
              className="w-full rounded-lg border border-ink-200 dark:border-ink-700 bg-transparent px-3 py-2 text-sm focus:outline-none focus:border-accent-light dark:focus:border-accent-dark"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-1.5">Email</label>
            <input
              id="email" name="email" type="email" required placeholder="name@company.com"
              value={form.email} onChange={handleChange}
              className="w-full rounded-lg border border-ink-200 dark:border-ink-700 bg-transparent px-3 py-2 text-sm focus:outline-none focus:border-accent-light dark:focus:border-accent-dark"
            />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium mb-1.5">Message</label>
            <textarea
              id="message" name="message" rows="4" required placeholder="What would you like to talk about?"
              value={form.message} onChange={handleChange}
              className="w-full rounded-lg border border-ink-200 dark:border-ink-700 bg-transparent px-3 py-2 text-sm focus:outline-none focus:border-accent-light dark:focus:border-accent-dark"
            />
          </div>
          <button type="submit" disabled={status === 'sending'} className="btn-primary w-full justify-center disabled:opacity-60">
            {status === 'sending' ? 'Sending…' : status === 'sent' ? 'Sent — thank you!' : 'Send message'}
          </button>
          {status === 'error' && <p role="alert" className="text-xs text-red-500">Something went wrong — try emailing directly instead.</p>}
        </form>
      </div>
    </Section>
  );
}
