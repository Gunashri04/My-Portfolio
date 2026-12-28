import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Handles scrolling when navigating between pages or #section links.
 * Cleans up any #hash after scrolling so future page refreshes stay at the top of Home.
 */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace('#', '');
      // Wait briefly so the destination page has mounted before scrolling
      const timer = setTimeout(() => {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
          window.history.replaceState(null, '', pathname);
        }
      }, 60);
      return () => clearTimeout(timer);
    }

    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}
