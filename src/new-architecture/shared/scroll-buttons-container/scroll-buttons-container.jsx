import React, { useEffect, useRef, useState } from 'react';

export const ScrollButtonsContainer = ({ children }) => {
  const [scrollActive, setScrollActive] = useState(false);
  const prevScrollTop = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const { scrollTop } = document.documentElement;
      if (scrollTop > prevScrollTop.current) {
        setScrollActive(false); // Скролл вниз
      } else if (scrollTop < prevScrollTop.current) {
        setScrollActive(true); // Скролл вверх
      }
      prevScrollTop.current = scrollTop;
    };

    const handleResize = () => {
      const { scrollHeight, clientHeight } = document.documentElement;
      setScrollActive(scrollHeight === clientHeight);
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleResize);

    handleResize();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div
      className={`bottom_overlay-buttons ${scrollActive ? 'scroll-active' : 'scroll-no-active'}`}
    >
      {children}
    </div>
  );
};

export default ScrollButtonsContainer;
