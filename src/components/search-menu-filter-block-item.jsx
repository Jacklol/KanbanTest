import React from "react"
import { Checkbox } from "./checkbox"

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
            <Checkbox
                className='search-menu-filter-block-checkbox'
                checked={isSelected}
            />
        </div>
    )
}
