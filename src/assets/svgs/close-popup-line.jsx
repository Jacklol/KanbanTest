import { COLORS } from '@colors';
import React from 'react';

import { px } from '@/new-architecture/utils';

export const ClosePopupLine = ({ style = {}, onPointerDown, onClick, stroke = COLORS.black }) => (
  <div
    style={style}
    onPointerDown={onPointerDown}
    className="close-popup-line"
    onClick={onClick}
    aria-hidden
  >
    <div style={{ height: px(4), width: px(30), backgroundColor: 'white', opacity: 0.5 }} />
  </div>
);
