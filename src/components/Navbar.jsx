import { useEffect, useState } from 'react';
import { navigation } from '../data/site';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const closeOnEscape = (event) => { if (event.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);

  const close = () => setMenuOpen(false);

  return (
    <header className={`navbar${scrolled ? ' navbar--scrolled' : ''}${menuOpen ? ' navbar--open' : ''}`} role="banner">
      <div className="navbar__inner">
        <a href="#top" className="navbar__logo" onClick={close} aria-label="Growth X Factor – Home">
          <img className="navbar__logo-image navbar__logo-image--light" src="/images/gxf-logo-light.png" alt="Growth X Factor" width="1131" height="538" fetchpriority="high" />
          <img className="navbar__logo-image navbar__logo-image--dark" src="/images/gxf-logo.png" alt="Growth X Factor" width="1131" height="538" />
        </a>
        <nav className="navbar__nav" aria-label="Main navigation">
          <ul className="navbar__links">{navigation.map(({ label, href }) => <li key={href}><a href={href} className="navbar__link" onClick={close}>{label}</a></li>)}</ul>
        </nav>
        <div className="navbar__actions">
          <a href="#contact" className="btn btn--sm navbar__cta" onClick={close}>Contact</a>
          <button type="button" className={`navbar__burger${menuOpen ? ' navbar__burger--open' : ''}`} onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-controls="navbar-mobile-menu" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}><span/><span/><span/></button>
        </div>
      </div>
      <div id="navbar-mobile-menu" className={`navbar__mobile${menuOpen ? ' navbar__mobile--open' : ''}`} inert={!menuOpen ? '' : undefined}>
        <ul>{navigation.map(({ label, href }) => <li key={href}><a href={href} onClick={close}>{label}</a></li>)}<li><a href="#contact" onClick={close}>Contact</a></li></ul>
      </div>
    </header>
  );
}
