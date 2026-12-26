import { useEffect, useState } from 'react';
import { Menu, Moon, Sparkles, Sun, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolio';

interface NavbarProps {
  activeSection: string;
  theme: 'paper' | 'dark';
  motionOn: boolean;
  onToggleTheme: () => void;
  onToggleMotion: () => void;
  onNavigate: (id: string) => void;
}

export function Navbar({
  activeSection,
  theme,
  motionOn,
  onToggleTheme,
  onToggleMotion,
  onNavigate,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const go = (id: string) => {
    setOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header className={`ed-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="container">
          <nav className="ed-nav" aria-label="Primary navigation">
            <a
              href="#home"
              className="ed-nav__brand"
              onClick={(e) => {
                e.preventDefault();
                go('home');
              }}
            >
              <span className="ed-nav__brand-dot" aria-hidden="true" />
              <span>{PROFILE.wordmark}</span>
            </a>

            <span className="ed-nav__status">
              <span className="ed-nav__status-dot" aria-hidden="true" />
              ({PROFILE.availability})
            </span>

            <ul className="ed-nav__links">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`ed-nav__link${activeSection === item.id ? ' is-active' : ''}`}
                    aria-current={activeSection === item.id ? 'true' : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      go(item.id);
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="ed-nav__controls">
              <button
                type="button"
                className={`ed-toggle-pill${motionOn ? ' is-on' : ''}`}
                onClick={onToggleMotion}
                aria-pressed={motionOn}
                title={motionOn ? 'Pause animations' : 'Enable animations'}
              >
                <Sparkles size={13} />
                <span className="ed-toggle-pill__label">{motionOn ? 'FX' : 'OFF'}</span>
              </button>

              <button
                type="button"
                className="ed-toggle-icon"
                onClick={onToggleTheme}
                aria-label={`Switch to ${theme === 'paper' ? 'dark obsidian' : 'light newsprint'} theme`}
                title={`Switch to ${theme === 'paper' ? 'Dark' : 'Paper'} theme`}
              >
                {theme === 'paper' ? <Moon size={15} /> : <Sun size={15} />}
              </button>

              <button
                type="button"
                className="ed-nav__mobile-btn"
                onClick={() => setOpen((v) => !v)}
                aria-label={open ? 'Close menu' : 'Open menu'}
                aria-expanded={open}
              >
                {open ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </nav>
        </div>
      </header>

      <div className={`ed-drawer${open ? ' is-open' : ''}`} aria-hidden={!open}>
        <ul className="ed-drawer__list">
          {NAV_ITEMS.map((item, i) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                tabIndex={open ? 0 : -1}
                className={`ed-drawer__link${activeSection === item.id ? ' is-active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  go(item.id);
                }}
              >
                <span className="num">0{i + 1}</span>
                <span>{item.label}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="kicker">
          {PROFILE.email} · {PROFILE.location}
        </div>
      </div>
    </>
  );
}
