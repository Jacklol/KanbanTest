import React from 'react';

import { objectSearchForOwnerResultItemStyles } from '../../styles';

const UserSearchResultItem = ({ id, Icon, firstName, lastName, onClick }) => (
  <button type="button" style={objectSearchForOwnerResultItemStyles.root} onClick={onClick}>
    <div style={objectSearchForOwnerResultItemStyles.iconContainer}>{Icon}</div>
    <div style={objectSearchForOwnerResultItemStyles.textBlock}>
      <p style={{ ...objectSearchForOwnerResultItemStyles.text, fontWeight: 'bold' }}>ID: {id}</p>
      <p style={objectSearchForOwnerResultItemStyles.text}>
        {lastName} {firstName}
      </p>
    </div>
  </button>
);
export default UserSearchResultItem;
