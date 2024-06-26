/* eslint-disable jsx-a11y/alt-text */
import React from 'react';

import { px } from '../constants/Px';
import { useLockBodyScroll } from '../hooks/useLockBodyScroll';

export const LoaderComponent = () => {
  useLockBodyScroll();
  return (
    <div
      style={{
        height: `calc(100dvh)`,
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        zIndex: 105,
      }}
      className="fixed bottom-0 left-0 right-0 top-0 flex items-center justify-center"
    >
      <div className="loader" />
    </div>
  );
};

export default LoaderComponent;
