import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Search, Link2, ShieldCheck, Check } from 'lucide-react';
import { projects } from '../data/content.js';
import Reveal, { SplitWords } from './Reveal.jsx';
import MagneticButton from './MagneticButton.jsx';
import { GithubIcon } from './Icons.jsx';
import { useIsMobile } from '../hooks/useMediaQuery.js';
import '../styles/projects.css';

/* Illustrative previews drawn in CSS — stand-ins until real screenshots are added. */
function Preview({ slug }) {
  if (slug === 'foundit') {
    return (
      <div className="mock mock--foundit">
        <div className="mock__hero">
          <span className="mock__brand">FoundIt</span>
          <span className="mock__line mock__line--lg" />
          <span className="mock__line" />
        </div>
        <div className="mock__steps">
          {[
            { icon: <Search size={20} />, t: 'Report' },
            { icon: <Link2 size={20} />, t: 'Match' },
            { icon: <ShieldCheck size={20} />, t: 'Verify' },
          ].map((s) => (
            <div key={s.t} className="mock__step">
              {s.icon}
              <b>{s.t}</b>
              <span className="mock__line mock__line--sm" />
            </div>
          ))}
        </div>
      </div>
    );
  }
  if (slug === 'tasks') {
    return (
      <div className="mock mock--tasks">
        <div className="mock__tasks-head">
          <b>Tasks</b>
          <span className="mock__pill">Assign</span>
        </div>
        {[true, true, false, false].map((done, i) => (
          <div key={i} className={`mock__row${done ? ' is-done' : ''}`}>
            <span className="mock__check">{done && <Check size={14} strokeWidth={3} />}</span>
            <span className="mock__line" style={{ width: `${70 - i * 9}%` }} />
            <span className="mock__avatar" />
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="mock mock--code">
      <pre aria-hidden="true">
        <code>
          <span className="c-k">function</span> <span className="c-f">Card</span>({'{ title }'}) {'{'}
          {'\n  '}
          <span className="c-k">return</span> (
          {'\n    '}&lt;<span className="c-t">article</span>&gt;
          {'\n      '}&lt;<span className="c-t">h2</span>&gt;{'{title}'}&lt;/<span className="c-t">h2</span>&gt;
          {'\n    '}&lt;/<span className="c-t">article</span>&gt;
          {'\n  '});
          {'\n}'}
        </code>
      </pre>
    </div>
  );
}

function Project({ p, index }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const mobile = useIsMobile();
  const calm = reduce || mobile;
  const flip = index % 2 === 1;

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const innerY = useTransform(scrollYProgress, [0, 1], [calm ? 0 : -28, calm ? 0 : 28]);
  const numY = useTransform(scrollYProgress, [0, 1], [calm ? 0 : 8, calm ? 0 : -8]);

  return (
    <article ref={ref} className={`project${flip ? ' project--flip' : ''}`} aria-labelledby={`project-${p.slug}`}>
      <Reveal direction={flip ? 'right' : 'left'} className="project__visual-wrap" duration={1.1} amount={0.2}>
        <div className={`project__visual project__visual--${p.tone}`} data-cursor="hover">
          <div className="project__window">
            <div className="project__bar" aria-hidden="true">
              <i /><i /><i />
              <span>{p.slug === 'frontend' ? 'App.jsx' : `${p.slug}.app`}</span>
            </div>
            <div className="project__zoom">
              <motion.div className="project__parallax" style={{ y: innerY }}>
                <div className="project__zoom-inner">
                  <Preview slug={p.slug} />
                </div>
              </motion.div>
            </div>
          </div>
          <span className="project__note">Illustrative preview</span>
        </div>
      </Reveal>

      <div className="project__info">
        <motion.span className="project__no" style={{ y: numY }} aria-hidden="true">{p.no}</motion.span>
        <Reveal direction="up" delay={0.1}>
          <span className="label">{p.kind}</span>
        </Reveal>
        <Reveal as="h3" id={`project-${p.slug}`} className="project__name" delay={0.15}>
          {p.name}
        </Reveal>
        <Reveal as="p" className="project__desc" delay={0.25}>
          {p.description}
        </Reveal>
        <Reveal as="ul" className="project__tags" delay={0.3} aria-label="Technologies used">
          {p.tech.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </Reveal>
        <Reveal className="project__actions" delay={0.4}>
          <MagneticButton href={p.primary.href} target="_blank" rel="noopener noreferrer">
            {p.primary.label} <ArrowUpRight size={16} aria-hidden="true" />
          </MagneticButton>
          <MagneticButton href={p.secondary.href} className="btn btn--ghost" target="_blank" rel="noopener noreferrer">
            <GithubIcon size={16} /> {p.secondary.label}
          </MagneticButton>
        </Reveal>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section section--ivory section--lap projects" aria-labelledby="projects-title">
      <div className="container">
        <header className="projects__head">
          <div>
            <Reveal direction="none">
              <span className="label">Featured projects</span>
            </Reveal>
            <h2 id="projects-title" className="display">
              <SplitWords text="SELECTED" className="projects__line" />
              <SplitWords text="work." className="projects__line" italicWords={['work']} delay={0.15} />
            </h2>
          </div>
          <Reveal as="p" className="projects__intro" delay={0.2}>
            Backend-first applications built with Django, plus a growing space for React and frontend experiments.
          </Reveal>
        </header>

        <div className="projects__list">
          {projects.map((p, i) => (
            <Project key={p.slug} p={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
