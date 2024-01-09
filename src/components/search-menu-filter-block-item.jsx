import React, { useContext } from 'react';

import { px } from '../constants/Px';
import { Checkbox } from './checkbox';
import { StateContext } from './state-provider';

export const SearchMenuFilterBlockItem = ({
  option,
  isSelected,
  toggleOption,
  save,
  setSave,
  show,
  setShow,
  date,
  setDataPickerId,
}) => {
  console.log('OPTION:', option);
  return (
    <div
      className={`search-menu-filter-block-item ${isSelected ? 'selected' : ''}`}
      onClick={
        option.withoutCheckbox
          ? null
          : () => {
              toggleOption(option);
            }
      }
    >
      <h5
        style={{
          color: option.withoutCheckbox && 'black',
        }}
      >
        {option.label}
      </h5>
      {option.withoutCheckbox && option.value === 'capacity' && (
        <p
          onClick={() => {
            setDataPickerId(1);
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
      {option.withNumber && option.value === 'free' && (
        <p
          onClick={() => {
            setDataPickerId(0);
            setShow(true);
            console.log('FREEZONE:', date.freeZone.freeZone);
          }}
          className={`pointer-events-auto absolute z-[2] font-normal ${
            date.freeZone.freeZone === '0' ? 'text-[#FA0303]' : 'text-[#0A84FE]'
          }`}
          style={{ right: px(79), fontSize: px(20), lineHeight: px(26) }}
        >
          {date.freeZone.freeZone}
        </p>
      )}
      {option.withNumber && option.value === 'bed' && (
        <p
          onClick={() => {
            setDataPickerId(2);
            setShow(true);
            console.log('SLEEPING PLACE:', date.sleepingPlace.sleepingPlace);
          }}
          className={`pointer-events-auto absolute z-[2] font-normal ${
            date.sleepingPlace.sleepingPlace === '0' ? 'text-[#FA0303]' : 'text-[#0A84FE]'
          }`}
          style={{ right: px(79), fontSize: px(20), lineHeight: px(26) }}
        >
          {date.sleepingPlace.sleepingPlace}
        </p>
      )}
      {!option.withoutCheckbox && (
        <Checkbox className="search-menu-filter-block-checkbox" checked={isSelected} />
      )}
    </div>
  );
};
