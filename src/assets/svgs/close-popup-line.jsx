import { COLORS } from '@colors';
import React from 'react';

import { px } from '@/new-architecture/utils';

export const ClosePopupLine = ({
  style = {},
  onPointerDown,
  onClick,
  stroke = COLORS.black,
  isWhite,
}) => {
  const colorStyle =
    isWhite || stroke === COLORS.white
      ? {
          backgroundColor: 'white',
          opacity: 0.5,
        }
      : {
          backgroundColor: 'black',
          opacity: 0.3,
        };

  return (
    <div
      style={style}
      onPointerDown={onPointerDown}
      className="close-popup-line"
      onClick={onClick}
      aria-hidden
    >
      <div style={{ height: px(4), width: px(30), ...colorStyle }} />
    </div>
  );
};
