import React, { useEffect, useRef, useState } from 'react';

export const ScrollButtonsContainer = ({ children }) => {
  const [scrollActive, setScrollActive] = useState(true);
  return (
    <div
      className={`bottom_overlay-buttons ${scrollActive ? 'scroll-active' : 'scroll-no-active'}`}
    >
      {children}
    </div>
  );
};

export default ScrollButtonsContainer;
