import { motion } from 'framer-motion';
import { skillGroups } from '../data/content.js';
import Reveal, { SplitWords } from './Reveal.jsx';
import { TechIcon } from './Icons.jsx';
import '../styles/skills.css';

const list = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } },
};
const item = {
  hidden: { opacity: 0, y: 24, scale: 0.96 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

const tones = { backend: 'burgundy', frontend: 'ivory', database: 'butter', tools: 'ivory' };

export default function Skills() {
  return (
    <section id="skills" className="section section--cream section--lap skills" aria-labelledby="skills-title">
      <div className="container">
        <header className="skills__head">
          <Reveal direction="none">
            <span className="label">Technical skills</span>
          </Reveal>
          <h2 id="skills-title" className="display">
            <SplitWords text="TOOLS OF" className="skills__line" />
            <SplitWords text="MY trade." className="skills__line" italicWords={['trade']} delay={0.15} />
          </h2>
        </header>

        <div className="skills__grid">
          {skillGroups.map((group, gi) => (
            <Reveal
              as="article"
              key={group.key}
              className={`skills__group skills__group--${group.key}`}
              data-tone={tones[group.key]}
              delay={gi * 0.08}
              amount={0.15}
            >
              <header className="skills__group-head">
                <span className="skills__count" aria-hidden="true">0{gi + 1}</span>
                <div>
                  <h3>{group.label}</h3>
                  <p>{group.note}</p>
                </div>
              </header>

              <motion.ul
                className="skills__items"
                variants={list}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
              >
                {group.items.map((t) => (
                  <motion.li
                    key={t.name}
                    className="skills__item"
                    variants={item}
                    whileHover={{ y: -8 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    data-cursor="hover"
                  >
                    <span className="skills__icon">
                      <TechIcon name={t.icon} size={34} />
                    </span>
                    <span className="skills__name">{t.name}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
