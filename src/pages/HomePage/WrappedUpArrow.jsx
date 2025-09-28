import { useEffect, useState } from 'react';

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
    const handleScroll = () => {
      const el = document.scrollingElement || document.documentElement;
      const { scrollTop, scrollHeight } = el;
      const scrollableHeight = scrollHeight - window.innerHeight;
      setScrollActiveBottom(scrollTop >= scrollableHeight - 800);
    };

    // run once on mount to set the initial state
    handleScroll();

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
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
