import Icon from '@components/Icon';
import Input from '@components/input';
import { px } from '@constants/Px';
import TypesIcon from '@types/TypesIcon';
import React from 'react';

const SearchInput = ({ value = '', setValue = () => {}, containerStyle = {} }) => (
  <div className="search-input-container" style={containerStyle}>
    <div
      onPointerDown={e => {
        dragControls.start(e);
      }}
    >
      <div className="search-input">
        <Icon
          type={TypesIcon.BLACKSEARCH}
          width={px(21.36)}
          height={px(21.36)}
          viewBox="0 0 21.357 21.358"
        />
        <Input
          placeholder="Искать..."
          value={value}
          onChange={e => {
            setValue(e.target.value);
          }}
        />
      </div>
    </div>
  </div>
);
export default SearchInput;
