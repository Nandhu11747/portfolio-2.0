import { Code2, Mail } from 'lucide-react';
import { iconPaths } from '../data/iconPaths.js';

// Brand glyphs come from simple-icons (see data/iconPaths.js).
// VS Code and LinkedIn glyphs are not shipped there, so they use Lucide / a small custom mark.

export function TechIcon({ name, size = 36 }) {
  if (name === 'vscode') {
    return <Code2 size={size} strokeWidth={1.6} aria-hidden="true" />;
  }
  const path = iconPaths[name];
  if (!path) return null;
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
      <path d={path} />
    </svg>
  );
}

export function GithubIcon({ size = 20 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
      <path d={iconPaths.github} />
    </svg>
  );
}

export function LinkedinIcon({ size = 20 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}

export function MailIcon({ size = 20 }) {
  return <Mail size={size} strokeWidth={1.8} aria-hidden="true" />;
}
