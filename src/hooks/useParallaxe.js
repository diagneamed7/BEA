import { useEffect } from 'react';

/**
 * Léger effet de profondeur : l'élément descend moins vite que la page (facteur 0,25).
 * Coupé si le visiteur a demandé moins d'animations, et calculé une fois par image.
 */
export default function useParallaxe(ref, facteur = 0.25) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const reduit =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduit) return undefined;

    let image = 0;
    const maj = () => {
      image = 0;
      const y = window.scrollY;
      if (y > window.innerHeight * 1.2) return; // l'ouverture n'est plus à l'écran
      el.style.transform = `translate3d(0, ${Math.round(y * facteur)}px, 0)`;
    };
    const auDefilement = () => {
      if (!image) image = requestAnimationFrame(maj);
    };
    window.addEventListener('scroll', auDefilement, { passive: true });
    return () => {
      window.removeEventListener('scroll', auDefilement);
      if (image) cancelAnimationFrame(image);
    };
  }, [ref, facteur]);
}
