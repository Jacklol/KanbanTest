import React from 'react';

import { px } from './px';

export const renderAddressLine = (line, maxLength, isTitle) => {
  if (!line) {
    return (
      <p className={`${isTitle ? 'card__address-title' : 'card__address'} line-clamp-2`}>&nbsp;</p>
    );
  }

  const truncatedLine = line.length >= maxLength ? `${line.slice(0, maxLength)}...` : line;

  let styles = {};

  if (isTitle) {
    styles = {
      marginTop: px(3),
      marginBottom: px(9),
    };
  }

  return (
    <p
      className={`${isTitle ? 'card__address-title' : 'card__address'} line-clamp-2`}
      style={styles}
    >
      {truncatedLine}
    </p>
  );
};
