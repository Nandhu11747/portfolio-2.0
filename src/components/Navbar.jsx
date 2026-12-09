import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { navLinks, site } from '../data/content.js';
import { useActiveSection } from '../hooks/useActiveSection.js';
import MagneticButton from './MagneticButton.jsx';
import '../styles/navbar.css';

const SECTION_IDS = navLinks.map((l) => l.id);

export default function Navbar() {
  const active = useActiveSection(SECTION_IDS);
  const [open, setOpen] = useState(false);

  // Lock scroll + close on Escape while the mobile menu is open.
  useEffect(() => {
    if (!open) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <>
    <header className={`nav${open ? ' is-open' : ''}`}>
      <div className="nav__inner">
        <a href="#home" className="nav__logo" aria-label={`${site.name} — back to top`}>
          <span className="nav__logo-mark" aria-hidden="true" />
          {site.wordmark}
        </a>

        <nav className="nav__links" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`nav__link${active === link.id ? ' is-active' : ''}`}
              aria-current={active === link.id ? 'true' : undefined}
            >
              {link.label}
              {active === link.id && (
                <motion.span layoutId="nav-underline" className="nav__underline" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
              )}
            </a>
          ))}
        </nav>

        <div className="nav__cta">
          <MagneticButton href="#contact" className="btn btn--sm" strength={0.2}>
            Let&apos;s Talk <ArrowUpRight size={16} aria-hidden="true" />
          </MagneticButton>
        </div>

        <button
          type="button"
          className="nav__toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="nav__sheet"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            <nav aria-label="Mobile">
              <ul>
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 + i * 0.06, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <a href={`#${link.id}`} onClick={() => setOpen(false)} className={active === link.id ? 'is-active' : ''}>
                      <span>0{i + 1}</span>
                      {link.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <a href="#contact" className="btn" onClick={() => setOpen(false)}>
              Let&apos;s Talk <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
