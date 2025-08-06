import React, { useEffect, useRef, useState } from 'react';

import { ScrollUpToTopArrow } from '@/components';

const WrappedUpArrow = () => {
  const prevScrollTop = useRef(0);

  const [scrollActiveBottom, setScrollActiveBottom] = useState(false);

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  useEffect(() => {
    const handleScroll = () => {
      const { scrollTop, scrollHeight } = document.documentElement;

      prevScrollTop.current = scrollTop;

      const scrollableHeight = scrollHeight - window.innerHeight;
      setScrollActiveBottom(window.scrollY >= scrollableHeight - 800);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <ScrollUpToTopArrow scrollActive={scrollActiveBottom} handleScrollToTop={handleScrollToTop} />
  );
};

export default WrappedUpArrow;
