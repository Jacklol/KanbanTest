import React from 'react';

import { px } from '../../constants/Px';

export const AddressLineFormat = ({ line, maxLength, isTitle }) => {
  const lineClass = `${isTitle ? 'card__address-title' : 'card__address'} line-clamp-2`;

  if (!line) {
    return (
      <>
        <p className={lineClass}>&nbsp;</p>
        {isTitle && <p className={lineClass}>&nbsp;</p>}
      </>
    );
  }

  const truncatedLine = line.length >= maxLength ? `${line.slice(0, maxLength)}...` : line;

  const lineStyles = isTitle
    ? {
        marginTop: px(3),
        marginBottom: px(6),
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        display: '-webkit-box',
        WebkitBoxOrient: 'vertical',
        wordWrap: 'break-word',
        WebkitLineClamp: 2,
      }
    : {
        marginTop: px(5),
      };

  return isTitle && line.length <= 15 && line.length > 0 ? (
    <p style={lineStyles}>
      <p className="card__address-title line-clamp-2">{truncatedLine}</p>
      <p className="card__address-title line-clamp-2">&nbsp;</p>
    </p>
  ) : (
    <p className={lineClass} style={lineStyles}>
      {truncatedLine}
    </p>
  );
};
