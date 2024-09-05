import { px } from '@utils';
import React from 'react';

export const BlueBackground = () => (
  <div
    style={{
      position: 'fixed',
      width: px(320),
      height: '100dvh',
      backgroundImage: `linear-gradient(to right, black, #13125E)`,
      backgroundRepeat: 'no-repeat',
      backgroundSize: '100dvw 100dvh',
      zIndex: -1,
    }}
  />
);

export default BlueBackground;
