'use client';

import { useEffect, useState } from 'react';

const LINKS = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'writing', label: 'Writing' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    const saved = localStorage.getItem('theme') as 'dark' | 'light' | null;
    const initial = saved ?? 'dark';
    setTheme(initial);
    document.documentElement.setAttribute('data-theme', initial);
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  };

  const scrollTo = (id: string) => {
    setOpen(false);
    if (window.location.pathname !== '/') {
      window.location.href = id === 'top' ? '/' : `/#${id}`;
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <nav>
        <div className="nav-inner">
          <button className="nav-logo" onClick={() => scrollTo('top')} aria-label="Back to top">
            Brian Gaines
          </button>

          <div className="nav-links">
            {LINKS.map(l => (
              <button key={l.id} className="nav-link" onClick={() => scrollTo(l.id)}>
                {l.label}
              </button>
            ))}
            <button
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? '☀' : '☾'}
            </button>
          </div>

          <button className={`hamburger ${open ? 'open' : ''}`} onClick={() => setOpen(!open)} aria-label="Toggle menu">
            <span /><span /><span />
          </button>
        </div>
      </nav>

      <div className={`mobile-menu ${open ? 'open' : ''}`}>
        {LINKS.map(l => (
          <a key={l.id} onClick={() => scrollTo(l.id)}>{l.label}</a>
        ))}
        <a onClick={() => { toggleTheme(); setOpen(false); }}>
          {theme === 'dark' ? 'Light Mode ☀' : 'Dark Mode ☾'}
        </a>
      </div>
    </>
  );
}