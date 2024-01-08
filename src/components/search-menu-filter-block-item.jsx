import React, { useContext } from 'react';

import { px } from '../constants/Px';
import { Checkbox } from './checkbox';
import { StateContext } from './state-provider';

export const SearchMenuFilterBlockItem = ({
  option,
  isSelected,
  toggleOption,
  capacityCount,
  setShowCapacity,
}) => (
  <div
    className={`search-menu-filter-block-item ${isSelected ? 'selected' : ''} ${
      option.withoutCheckbox ? 'pointer-events-none' : ''
    }`}
    onClick={() => {
      toggleOption(option);
    }}
  >
    <h5>{option.label}</h5>
    {option.withoutCheckbox && (
      <p
        onClick={() => {
          setShowCapacity(true);
        }}
        className="pointer-events-auto absolute z-[2] font-normal text-[#0A84FE]"
        style={{ right: px(79), fontSize: px(20), lineHeight: px(26) }}
      >
        {capacityCount}
      </p>
    )}
    {option.withNumber && (
      <p
        className="absolute font-normal text-[#0A84FE]"
        style={{ right: px(79), fontSize: px(20), lineHeight: px(26) }}
      >
        26
      </p>
    )}
    {!option.withoutCheckbox && (
      <Checkbox className="search-menu-filter-block-checkbox" checked={isSelected} />
    )}
  </div>
);
