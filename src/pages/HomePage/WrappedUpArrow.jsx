import { useEffect, useState } from 'react';

// Ensure browser doesn't auto-restore scroll on SPA navigation (Safari/iOS may restore after first paint)
if (typeof window !== 'undefined' && 'scrollRestoration' in window.history) {
  try {
    window.history.scrollRestoration = 'manual';
  } catch {}
}

import { ScrollUpToTopArrow } from '@/components';

const WrappedUpArrow = () => {
  const [scrollActiveBottom, setScrollActiveBottom] = useState(false);

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  useEffect(() => {
    const onScroll = () => {
      const el = document.scrollingElement || document.documentElement;
      const { scrollTop, scrollHeight } = el;
      const scrollableHeight = scrollHeight - window.innerHeight;

      setScrollActiveBottom(scrollTop >= scrollableHeight - 800);
    };

    const onResize = () => {
      onScroll();
    };

    const update = () => {
      onScroll();
    };

    onScroll();

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    window.addEventListener('orientationchange', onResize);
    // When navigating with bfcache or after route change, Safari may adjust viewport after first paint
    window.addEventListener('pageshow', update);
    window.addEventListener('load', update, { once: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('orientationchange', onResize);
      window.removeEventListener('pageshow', update);
      window.removeEventListener('load', update);
    };
  }, []);

  return (
    <div
      style={{ position: 'fixed', right: 16, bottom: 16, zIndex: 1000 }}
      aria-hidden={!scrollActiveBottom}
    >
      <ScrollUpToTopArrow scrollActive={scrollActiveBottom} handleScrollToTop={handleScrollToTop} />
    </div>
  );
};

export default WrappedUpArrow;
