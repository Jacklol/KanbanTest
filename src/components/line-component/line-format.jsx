import React from 'react';
import Truncate from 'react-truncate';

import { numberPx } from '../../constants/Px';

export const AddressLineFormat = ({ line, isTitle }) => {
  const lineClass = `${isTitle ? 'card__address-title' : 'card__address'} line-clamp-2`;

  if (!line) {
    return null;
  }

  const commonStyles = {
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    display: '-webkit-box',
    WebkitBoxOrient: 'vertical',
    wordBreak: 'break-all',
    WebkitLineClamp: 1,
    hyphens: 'auto',
    height: '100%',
  };

  return isTitle ? (
    <p className="card__address-title line-clamp-2 opacity-100">
      <span className="">{line.split(' ')[0]} </span>
      <Truncate lines={1} width={numberPx(124)}>
        {line.split(' ').slice(1).join(' ')}
      </Truncate>
    </p>
  ) : (
    <p className={lineClass} style={commonStyles}>
      {line}
    </p>
  );
};
