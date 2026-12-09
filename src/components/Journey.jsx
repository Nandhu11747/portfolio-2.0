import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { journey } from '../data/content.js';
import Reveal, { SplitWords } from './Reveal.jsx';
import '../styles/journey.css';

export default function Journey() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 65%', 'end 70%'] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });

  return (
    <section id="journey" className="section section--butter section--lap journey" aria-labelledby="journey-title">
      <div className="container">
        <header className="journey__head">
          <Reveal direction="none">
            <span className="label">My development journey</span>
          </Reveal>
          <h2 id="journey-title" className="display">
            <SplitWords text="THE JOURNEY" className="journey__line" />
            <SplitWords text="so far." className="journey__line" italicWords={['so', 'far']} delay={0.15} />
          </h2>
        </header>

        <ol className="timeline" ref={ref}>
          <span className="timeline__track" aria-hidden="true">
            <motion.span className="timeline__fill" style={{ scaleY: progress }} />
          </span>

          {journey.map((step, i) => (
            <li key={`${step.year}-${i}`} className={`timeline__item${i % 2 ? ' is-right' : ''}`}>
              <Reveal
                direction={i % 2 ? 'right' : 'left'}
                className="timeline__body"
                amount={0.35}
              >
                <span className="timeline__year" aria-hidden="true">{step.year}</span>
                <div className="timeline__card">
                  <p className="timeline__when">{step.year}</p>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </Reveal>
              <motion.span
                className="timeline__node"
                aria-hidden="true"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, amount: 1 }}
                transition={{ type: 'spring', stiffness: 260, damping: 16 }}
              />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
