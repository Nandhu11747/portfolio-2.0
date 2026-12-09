import { ArrowUp } from 'lucide-react';
import { navLinks, site } from '../data/content.js';
import { SplitWords } from './Reveal.jsx';
import { GithubIcon, LinkedinIcon } from './Icons.jsx';
import '../styles/footer.css';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <p className="footer__name">{site.wordmark}.</p>
            <p className="footer__role">{site.title}</p>
          </div>

          <nav className="footer__nav" aria-label="Footer">
            {navLinks.map((l) => (
              <a key={l.id} href={`#${l.id}`}>{l.label}</a>
            ))}
          </nav>

          <div className="footer__socials">
            <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <GithubIcon size={18} />
            </a>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <LinkedinIcon size={18} />
            </a>
            <a href="#home" className="footer__top-link" aria-label="Back to top">
              <ArrowUp size={18} />
            </a>
          </div>
        </div>

        <p className="footer__statement" aria-label="Thanks for scrolling.">
          <SplitWords text="THANKS FOR" className="footer__line" stagger={0.1} />
          <SplitWords text="scrolling." className="footer__line" italicWords={['scrolling']} delay={0.2} stagger={0.1} />
        </p>

        <div className="footer__bottom">
          <p>© {year} {site.name} All rights reserved.</p>
          <p>{site.location}</p>
        </div>
      </div>
    </footer>
  );
}
