import React from 'react';

import { ownerObjectSearchPlaceholderStyles } from './styles';

const OwnerObjectSearchPlaceholder = () => (
  <div style={ownerObjectSearchPlaceholderStyles.root}>
    <p style={ownerObjectSearchPlaceholderStyles.text}>
      Мы не нашли результатов соответствующих вашему запросу
    </p>
  </div>
);

export default OwnerObjectSearchPlaceholder;
