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
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
          const threshold = Math.max(scrollableHeight - 800, 0);
          setScrollActiveBottom(window.scrollY >= threshold);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll);
    // run once to initialize in case user is already at bottom on mount
    setTimeout(() => {
      handleScroll();
    }, 50);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (window.scrollY === 0) {
      setScrollActiveBottom(false);
    }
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
