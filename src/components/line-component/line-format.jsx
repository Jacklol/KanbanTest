import React from 'react';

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
    hyphens: 'auto',
  };

  const lineStyles = {
    ...commonStyles,
    WebkitLineClamp: isTitle ? 2 : 1,
    wordBreak: isTitle ? 'break-word' : 'break-all',
  };

  return (
    <p className={lineClass} style={lineStyles}>
      {line}
    </p>
  );
};
