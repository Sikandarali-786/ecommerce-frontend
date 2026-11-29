import { useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollRestoration = () => {
  const { pathname, search, hash } = useLocation();

  useLayoutEffect(() => {
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
  }, []);

  // Reset after route changes and once more after the browser finishes restoring scroll.
  useLayoutEffect(() => {
    const root = document.documentElement;
    const body = document.body;
    const previousScrollBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    const scrollToTop = () => {
      root.scrollTop = 0;
      body.scrollTop = 0;
      window.scrollTo(0, 0);
    };

    scrollToTop();
    const frame = window.requestAnimationFrame(scrollToTop);
    const timeout = window.setTimeout(() => {
      scrollToTop();
      window.requestAnimationFrame(() => {
        root.style.scrollBehavior = previousScrollBehavior;
      });
    }, 50);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timeout);
      root.style.scrollBehavior = previousScrollBehavior;
    };
  }, [pathname, search, hash]);

  return null;
};

export default ScrollRestoration;
