import { ReactNode, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';

interface PageTransitionProps {
  children: ReactNode;
}

/**
 * Wraps route content and plays a smooth enter animation every time the
 * pathname changes, so navigating between Home and Projects feels polished.
 */
export default function PageTransition({ children }: PageTransitionProps) {
  const location = useLocation();
  const [animKey, setAnimKey] = useState(0);
  const isFirstRender = useRef(true);

  useEffect(() => {
    // Don't force an extra remount on the very first load.
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    setAnimKey((k) => k + 1);
  }, [location.pathname]);

  useEffect(() => {
    // Start each new page from the top for a consistent transition,
    // unless a hash section is requested (the page handles that itself).
    if (!location.hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [location.pathname, location.hash]);

  return (
    <div key={animKey} className="page-transition">
      {children}
    </div>
  );
}