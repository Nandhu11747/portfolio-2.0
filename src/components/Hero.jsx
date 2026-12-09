import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { site } from '../data/content.js';
import { SplitWords } from './Reveal.jsx';
import MagneticButton from './MagneticButton.jsx';
import ParticleField from './ParticleField.jsx';
import Portrait from './Portrait.jsx';
import { GithubIcon, LinkedinIcon, MailIcon } from './Icons.jsx';
import { useIsMobile } from '../hooks/useMediaQuery.js';
import '../styles/hero.css';

// Intro curtain lasts ~2s, so hero motion starts just after it lifts (no curtain when motion is reduced).
const START_FULL = 1.6;

const socials = [
  { label: 'GitHub', href: site.github, icon: <GithubIcon size={18} /> },
  { label: 'LinkedIn', href: site.linkedin, icon: <LinkedinIcon size={18} /> },
  { label: 'Email', href: `mailto:${site.email}`, icon: <MailIcon size={18} /> },
];

const floaters = [
  { text: 'Django', className: 'float float--a', delay: 0 },
  { text: '</>', className: 'float float--b', delay: 1.2 },
  { text: 'Python', className: 'float float--c', delay: 2.1 },
];

export default function Hero() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const mobile = useIsMobile();
  const calm = reduce || mobile;
  const START = reduce ? 0 : START_FULL;

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, calm ? 0 : 90]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, calm ? 0 : -50]);

  const fade = (delay) => ({
    initial: { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] },
  });

  return (
    <section id="home" className="hero" ref={ref} aria-label="Introduction">
      <div className="hero__panel on-burgundy">
        <ParticleField />

        <motion.ul
          className="hero__socials"
          aria-label="Social links"
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: START + 0.9 }}
        >
          {socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target={s.href.startsWith('http') ? '_blank' : undefined}
                rel={s.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                aria-label={s.label}
                className="hero__social"
              >
                {s.icon}
              </a>
            </li>
          ))}
          <li className="hero__socials-line" aria-hidden="true" />
        </motion.ul>

        <motion.div className="hero__visual" style={{ y: portraitY }}>
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.1, delay: START, ease: [0.22, 1, 0.36, 1] }}
          >
            <Portrait variant="hero" />
          </motion.div>
          {!calm &&
            floaters.map((f) => (
              <motion.span
                key={f.text}
                className={f.className}
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
                transition={{
                  opacity: { delay: START + 0.8 + f.delay * 0.1, duration: 0.6 },
                  scale: { delay: START + 0.8 + f.delay * 0.1, duration: 0.6 },
                  y: { delay: START + 1 + f.delay, duration: 6, repeat: Infinity, ease: 'easeInOut' },
                }}
              >
                {f.text}
              </motion.span>
            ))}
        </motion.div>

        <motion.div className="hero__content" style={{ y: textY }}>
          <motion.div className="hero__meta" {...fade(START)}>
            <span className="label">{site.title}</span>
            <span className="hero__status">
              <span className="hero__dot" aria-hidden="true" />
              Open to opportunities
            </span>
          </motion.div>

          <h1 className="hero__title">
            <SplitWords text="HELLO, I'M" as="span" className="hero__line" onView={false} delay={START + 0.1} />
            <SplitWords text="NANDAGOPAL." as="span" className="hero__line hero__line--name" onView={false} delay={START + 0.35} />
          </h1>

          <motion.p className="hero__headline" {...fade(START + 0.8)}>
            Building Digital Experiences <em>Through Code.</em>
          </motion.p>

          <motion.p className="hero__desc" {...fade(START + 1)}>
            I&apos;m a Python / Django Developer passionate about building functional, user-focused web applications and
            exploring modern frontend technologies.
          </motion.p>

          <motion.div className="hero__actions" {...fade(START + 1.2)}>
            <MagneticButton href="#projects">
              Explore My Work <ArrowRight size={16} aria-hidden="true" />
            </MagneticButton>
            <MagneticButton href="#contact" className="btn btn--ghost">
              Let&apos;s Connect
            </MagneticButton>
          </motion.div>
        </motion.div>

        <motion.a
          href="#about"
          className="hero__scroll"
          aria-label="Scroll to the About section"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: START + 1.8, duration: 0.8 }}
        >
          <span>Scroll</span>
          <span className="hero__scroll-track" aria-hidden="true">
            <span className="hero__scroll-dot" />
          </span>
          <ArrowDown size={14} aria-hidden="true" />
        </motion.a>
      </div>
    </section>
  );
}
