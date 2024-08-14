import React from 'react';

import { objectSearchForOwnerResultItemStyles } from '../../../styles';
import { px } from '@utils/px';

const ObjectOwnerSearchResultItem = ({ Icon, title = '', subtitle = '', onClick }) => (
  <button type="button" style={objectSearchForOwnerResultItemStyles.root} onClick={onClick}>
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
