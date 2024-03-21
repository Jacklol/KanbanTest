import React from 'react';

import { px } from '../../constants/Px';

export const AddressLineFormat = ({ line, isTitle }) => {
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
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        display: '-webkit-box',
        WebkitBoxOrient: 'vertical',
        wordWrap: 'break-word',
        WebkitLineClamp: 1,
      };

  return (
    <p className={`${lineClass} line-clamp-2`} style={lineStyles}>
      {line}
    </p>
  );
};
