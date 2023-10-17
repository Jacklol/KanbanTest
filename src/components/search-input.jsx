import React, { useEffect, useRef } from "react"
import Input from "./input"
import SearchSvg from "../assets/svgs/search"
import { SearchInputResults } from "./search-input-results"

export const SearchInput = ({
    searchInputOpen,
    searchInputResult,
    setSearchInputOpen,
    searchValue,
    setSearchValue,
    clearSearchInput
}) => {
    const wrapperRef = useRef(null)

    return (
        <div className='search-input-container'>
            <div className='search-input' ref={wrapperRef}>
                <SearchSvg />
                <Input
                    placeholder='Искать...'
                    value={searchValue}
                    onChange={(e) => {
                        setSearchValue(e.target.value)
                        setSearchInputOpen(true)
                    }}
                />
            </div>
            {searchInputOpen && searchValue && (
                <SearchInputResults
                clearSearchInput={clearSearchInput}
                    searchInputResults={searchInputResult}
                    setSearchInputOpen={setSearchInputOpen}
                />
            )}
        </div>
    )
}
export default SearchInput
