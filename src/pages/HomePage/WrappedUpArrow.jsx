import { useEffect, useState } from 'react';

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
      const docEl = document.documentElement;
      const body = document.body;

      const scrollTop = window.pageYOffset || docEl.scrollTop || body.scrollTop || 0;

      const viewportHeight = window.visualViewport
        ? Math.round(window.visualViewport.height)
        : window.innerHeight;

      const scrollHeight = Math.max(
        body.scrollHeight,
        docEl.scrollHeight,
        body.offsetHeight,
        docEl.offsetHeight,
        body.clientHeight,
        docEl.clientHeight
      );

      const scrollableHeight = scrollHeight - viewportHeight;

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
    window.addEventListener('pageshow', update);
    document.addEventListener('visibilitychange', update);
    window.addEventListener('load', update, { once: true });

    let ro;
    if ('ResizeObserver' in window) {
      ro = new ResizeObserver(() => update());
      ro.observe(document.documentElement);
    }

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('orientationchange', onResize);
      window.removeEventListener('pageshow', update);
      document.removeEventListener('visibilitychange', update);
      window.removeEventListener('load', update);
      if (ro) ro.disconnect();
    };
  }, []);

  return (
    <div aria-hidden={!scrollActiveBottom}>
      <ScrollUpToTopArrow scrollActive={scrollActiveBottom} handleScrollToTop={handleScrollToTop} />
    </div>
  );
};

export default WrappedUpArrow;
