import React, { useContext } from 'react';

import { px } from '../constants/Px';
import { Checkbox } from './checkbox';
import { StateContext } from './state-provider';

export const SearchMenuFilterBlockItem = ({
  option,
  isSelected,
  toggleOption,
  show,
  setShow,
  date,
  setDataPickerId,
}) => {
  console.log(setDataPickerId);

  return (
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
            setDataPickerId(0);
            setShow(true);
          }}
          className={`pointer-events-auto absolute z-[2] font-normal ${
            date.capacity.capacity === '0' ? 'text-[#FA0303]' : 'text-[#0A84FE]'
          }`}
          style={{ right: px(79), fontSize: px(20), lineHeight: px(26) }}
        >
          {date.capacity.capacity}
        </p>
      )}
      {option.withNumber && (
        <p
          onClick={() => {
            setDataPickerId(1);
            setShow(true);
          }}
          className={`pointer-events-auto absolute z-[2] font-normal ${
            date.freeZone.freeZone === '0' ? 'text-[#FA0303]' : 'text-[#0A84FE]'
          }`}
          style={{ right: px(79), fontSize: px(20), lineHeight: px(26) }}
        >
          {date.freeZone.freeZone}
        </p>
      )}
      {!option.withoutCheckbox && (
        <Checkbox className="search-menu-filter-block-checkbox" checked={isSelected} />
      )}
    </div>
  );
};
