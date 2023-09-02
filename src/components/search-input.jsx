import React from "react"
import Input from "./input"
import SearchSvg from "../assets/svgs/search"

export const SearchInput = () => {
    return (
        <div className='search-input'>
            <SearchSvg />
            <Input placeholder='Искать' />
        </div>
    )
}
export default SearchInput
