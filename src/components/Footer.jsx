import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Logo from './Logo.jsx';
import { CONTACT } from '../config/contact.js';

export default function Footer() {
  const pied = useRef(null);

  // Les colonnes apparaissent quand le pied de page entre à l'écran.
  useEffect(() => {
    const el = pied.current;
    if (!el) return undefined;
    if (typeof IntersectionObserver === 'undefined') {
      el.classList.add('in');
      return undefined;
    }
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        el.classList.add('in');
        obs.disconnect();
      }
    }, { threshold: 0.15 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <footer className="ft" id="reseaux" ref={pied}>
      <div className="wrap">
        <div className="cols">
          <div className="fbrand">
            <Logo largeur={96} />
            <span className="brand-mots">Bamba Élégance Africaine</span>
          </div>

          <div>
            <h3>Nos réseaux sociaux</h3>
            <ul>
              <li><a href={CONTACT.instagram} target="_blank" rel="noopener">Instagram</a></li>
              <li><a href={CONTACT.tiktok} target="_blank" rel="noopener">TikTok</a></li>
              <li><a href={CONTACT.facebook} target="_blank" rel="noopener">Facebook</a></li>
            </ul>
          </div>

          <div>
            <h3>Commander</h3>
            <span className="tel">{CONTACT.affichage}</span>
            <Link className="btn btn--plein" to="/commander">Commander ici</Link>
          </div>
        </div>

        <div className="base">
          <span>© {new Date().getFullYear()} BEA — Bamba Élégance Africaine</span>
          <Link to="/mentions-legales">Mentions légales</Link>
        </div>
      </div>
    </footer>
  );
}
