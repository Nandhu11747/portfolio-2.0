import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { aboutBlocks, site } from '../data/content.js';
import Reveal, { SplitWords } from './Reveal.jsx';
import Portrait from './Portrait.jsx';
import { useIsMobile } from '../hooks/useMediaQuery.js';
import '../styles/about.css';

export default function About() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const mobile = useIsMobile();
  const calm = reduce || mobile;
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const orbY = useTransform(scrollYProgress, [0, 1], [calm ? 0 : 80, calm ? 0 : -120]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [calm ? 0 : 40, calm ? 0 : -40]);

  return (
    <section id="about" className="section section--butter section--lap about" ref={ref} aria-labelledby="about-title">
      <motion.div className="about__orb" style={{ y: orbY }} aria-hidden="true" />

      <div className="container about__grid">
        <div className="about__head">
          <Reveal direction="none">
            <span className="label">About me</span>
          </Reveal>
          <h2 id="about-title" className="display about__title">
            <SplitWords text="A LITTLE" className="about__line" />
            <SplitWords text="ABOUT me." className="about__line" italicWords={['me']} delay={0.15} />
          </h2>
          <Reveal className="about__meta" delay={0.2}>
            <span>{site.name} ({site.nickname})</span>
            <span>{site.location}</span>
            <span>BSc Computer Science</span>
          </Reveal>
        </div>

        <Reveal direction="right" className="about__portrait" duration={1.1}>
          <motion.div style={{ y: portraitY }}>
            <Portrait variant="about" />
          </motion.div>
        </Reveal>

        <ol className="about__blocks">
          {aboutBlocks.map((b, i) => (
            <Reveal as="li" key={b.no} className="about__block" delay={i * 0.12}>
              <span className="about__no" aria-hidden="true">{b.no}</span>
              <h3>
                <span className="sr-only">{b.no} — </span>
                {b.title}
              </h3>
              <p>{b.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
