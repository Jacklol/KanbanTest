import React, { useEffect, useMemo, useState } from 'react';

import { px } from '../constants/Px';
import { CircleButton } from '../new-architecture/shared';
import { TypesIcon } from '../types/TypesIcon';

export const ScrollUpToTopArrow = () => {
  const [scrollActiveBottom, setScrollActiveBottom] = useState(false);

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const icon = useMemo(
    () => ({
      type: TypesIcon.ARROWTOP,
      viewBox: '0 0 14 21',
      width: px(14),
      height: px(21),
    }),
    [],
  );

  useEffect(() => {
    const tickingRef = { current: false };

    const updateScrollState = () => {
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      const threshold = Math.max(scrollableHeight - 800, 0);
      setScrollActiveBottom(window.scrollY >= threshold);
    };

    const handleScroll = () => {
      if (tickingRef.current) return;
      tickingRef.current = true;
      window.requestAnimationFrame(() => {
        updateScrollState();
        tickingRef.current = false;
      });
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', handleScroll, { passive: true });
      window.addEventListener('resize', handleScroll, { passive: true });
      handleScroll();
    }

    return () => {
      if (typeof window !== 'undefined') {
        window.removeEventListener('scroll', handleScroll);
        window.removeEventListener('resize', handleScroll);
      }
    };
  }, []);

  const containerClass = `scroll-up-to-top-container ${
    scrollActiveBottom ? 'scroll-active' : 'scroll-no-active'
  }`;

  return (
    <button
      type="button"
      className={containerClass}
      onClick={handleScrollToTop}
      aria-label="Прокрутить наверх"
    >
      <CircleButton icon={icon} className="text-[#0A84FE]" />
    </button>
  );
};

export default ScrollUpToTopArrow;
