import React from 'react';

import Avatar from '../../../avatar';
import { objectSearchForOwnerResultItemStyles } from '../../styles';

const UserSearchResultItem = ({ id, avatarUrl = '', firstName, lastName, onClick }) => (
  <button type="button" style={objectSearchForOwnerResultItemStyles.root} onClick={onClick}>
    <Avatar url={avatarUrl} firstName={firstName} />
    <div style={objectSearchForOwnerResultItemStyles.textBlock}>
      <p style={{ ...objectSearchForOwnerResultItemStyles.text, fontWeight: 'bold' }}>ID: {id}</p>
      <p style={objectSearchForOwnerResultItemStyles.text}>
        {lastName} {firstName}
      </p>
    </div>
  </button>
);
export default UserSearchResultItem;
