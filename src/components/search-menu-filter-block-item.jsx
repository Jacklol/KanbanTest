import React from "react"
import { Checkbox } from "./checkbox"
import { px } from '../constants/Px';

export const SearchMenuFilterBlockItem = ({
    option,
    isSelected,
    toggleOption,
}) => {

    return (
        <div
            className={`search-menu-filter-block-item ${
                isSelected ? "selected" : ""
            }`}
            onClick={() => toggleOption(option)}
        >
            <h5>{option.label}</h5>
            {option.withNumber && <p className='font-normal absolute' style={{right:px(79), fontSize:px(20),lineHeight:px(26)}}>26</p>}
            <Checkbox
                className='search-menu-filter-block-checkbox'
                checked={isSelected}
            />
        </div>
    )
}
