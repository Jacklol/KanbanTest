import { px } from '@utils';
import React from 'react';

export const BlueBackground = () => (
  <div
    style={{
      position: 'fixed',
      width: px(320),
      height: '100dvh',
      backgroundImage: `linear-gradient(142deg, rgba(30,78,140,1) 0%, rgba(2,6,17,1) 50%, rgba(2,6,16,1) 100%, rgba(254,255,255,1) 100%)`,
      backgroundRepeat: 'no-repeat',
      backgroundSize: '100dvw 100dvh',
      zIndex: -1,
    }}
  />
);

export default BlueBackground;
