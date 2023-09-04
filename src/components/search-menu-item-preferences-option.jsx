import React from "react"
import Option from "./option"

export const SearchMenuItemPreferencesOption = ({ option, onClick }) => {
    return (
        <Option
            className='search-menu-item-preferences-option'
            onClick={onClick}
        >
            {option}
        </Option>
    )
}
