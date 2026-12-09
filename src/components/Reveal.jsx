import { motion } from 'framer-motion';

// Fade-up / slide-in when entering the viewport. Direction: up | left | right.
const offsets = {
  up: { y: 36, x: 0 },
  left: { x: -48, y: 0 },
  right: { x: 48, y: 0 },
  none: { x: 0, y: 0 },
};

export default function Reveal({
  as = 'div',
  direction = 'up',
  delay = 0,
  duration = 0.9,
  amount = 0.25,
  className,
  children,
  ...rest
}) {
  const Tag = motion[as] || motion.div;
  const { x, y } = offsets[direction];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

// Word-by-word staggered heading reveal (also used on scroll for section headings).
export function SplitWords({
  text,
  as = 'span',
  className,
  delay = 0,
  stagger = 0.08,
  onView = true,
  italicWords = [],
}) {
  const Tag = motion[as] || motion.span;
  const words = text.split(' ');
  const container = {
    hidden: {},
    show: { transition: { staggerChildren: stagger, delayChildren: delay } },
  };
  const word = {
    hidden: { y: '110%' },
    show: { y: '0%', transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
  };
  const viewProps = onView
    ? { initial: 'hidden', whileInView: 'show', viewport: { once: true, amount: 0.6 } }
    : { initial: 'hidden', animate: 'show' };

  return (
    <Tag className={className} variants={container} {...viewProps}>
      <span className="sr-only">{text}</span>
      {words.map((w, i) => (
        <span key={i} aria-hidden="true" style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'bottom', paddingBottom: '0.22em', marginBottom: '-0.22em', paddingRight: '0.04em' }}>
          <motion.span variants={word} style={{ display: 'inline-block' }}>
            {italicWords.includes(w.replace(/[.,]/g, '')) ? <em>{w}</em> : w}
          </motion.span>
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  );
}
