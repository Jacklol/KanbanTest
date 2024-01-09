import React, { useContext } from 'react';

import { px } from '../constants/Px';
import { Checkbox } from './checkbox';
import { StateContext } from './state-provider';

export const SearchMenuFilterBlockItem = ({
    option,
    isSelected,
    toggleOption,
  save,
  setSave

}) => {

    return (
        <div
            className={`search-menu-filter-block-item ${
                isSelected ? "selected" : ""
            }`}
            onClick={option.withoutCheckbox? null:() => {
                toggleOption(option);

            }}
        >
            <h5 style={{
                color:option.withoutCheckbox && 'black'
            }}>{option.label}</h5>
          {option.withoutCheckbox && <p className='text-[#0A84FE] font-normal absolute' style={{right:px(79), fontSize:px(20),lineHeight:px(26)}}>4</p>}
            {option.withNumber && <p className='text-[#0A84FE] font-normal absolute' style={{right:px(79), fontSize:px(20),lineHeight:px(26)}}>27</p>}
          {!option.withoutCheckbox && <Checkbox
            className='search-menu-filter-block-checkbox'
            checked={isSelected}
          />}
        </div>
    )
}
