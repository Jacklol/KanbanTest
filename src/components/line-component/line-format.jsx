import React from 'react';

import { px } from '../../constants/Px';

export const AddressLineFormat = (line, maxLength, isTitle) => {
  const lineClass = isTitle ? 'card__address-title' : 'card__address';
  const emptyLine = <p className={`${lineClass} line-clamp-2`}>&nbsp;</p>;

  if (!line) {
    return (
      <>
        {isTitle && (
          <>
            {emptyLine}
            {emptyLine}
          </>
        )}
        {!isTitle && emptyLine}
      </>
    );
  }

  const truncatedLine = line.length >= maxLength ? `${line.slice(0, maxLength)}...` : line;

  const lineStyles = isTitle
    ? {
        marginTop: px(3),
        marginBottom: px(6),
      }
    : { marginTop: px(5) };

  return (
    <p className={`${lineClass} line-clamp-2`} style={lineStyles}>
      {truncatedLine}
    </p>
  );
};
