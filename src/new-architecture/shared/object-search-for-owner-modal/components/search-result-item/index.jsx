import React from 'react';

import { objectSearchForOwnerResultItemStyles } from '../../styles';

const ObjectOwnerSearchResultItem = ({ Icon, title = '', subtitle = '', onClick, style }) => (
  <button
    type="button"
    style={{ ...objectSearchForOwnerResultItemStyles.root, ...style }}
    onClick={onClick}
  >
    <div style={objectSearchForOwnerResultItemStyles.iconContainer}>{Icon}</div>
    <div style={objectSearchForOwnerResultItemStyles.textBlock}>
      <p style={{ ...objectSearchForOwnerResultItemStyles.text, fontWeight: 'bold' }}>{title}</p>
      <p
        style={{
          ...objectSearchForOwnerResultItemStyles.text,
          ...(subtitle.length === 0 ? { color: 'transparent' } : {}),
        }}
      >
        {subtitle || '-'}
      </p>
    </div>
  </button>
);

export default ObjectOwnerSearchResultItem;
