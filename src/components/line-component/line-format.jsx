import React from 'react';

import { px } from '../../constants/Px';

export const AddressLineFormat = (line, maxLength, isTitle) => {
  const lineClass = isTitle ? 'card__address-title' : 'card__address';

  if (!line) {
    return <p className={`${lineClass} line-clamp-2`}>&nbsp;</p>;
  }

  const truncatedLine = line.length >= maxLength ? `${line.slice(0, maxLength)}...` : line;

  const lineStyles = isTitle
    ? {
        marginTop: px(3),
        marginBottom: px(9),
      }
    : {};

  return (
    <p className={`${lineClass} line-clamp-2`} style={lineStyles}>
      {truncatedLine}
    </p>
  );
};
