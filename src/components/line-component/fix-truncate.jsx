import React from 'react';

import { numberPx } from '../../constants/Px';

export const FixTruncate = ({ title, spanClass }) => {
  const firstWord = title.split(' ')[0];
  const rest = title.split(' ').slice(1).join(' ');

  return (
    <span className="inline">
      <span className={spanClass}>{firstWord} </span>
      <span
        className="inline-block overflow-hidden text-ellipsis whitespace-nowrap align-top"
        style={{ maxWidth: numberPx(124) }}
      >
        {rest}
      </span>
    </span>
  );
};
