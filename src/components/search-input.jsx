import React from "react"
import Input from "./input"
import SearchSvg from "../assets/svgs/search"
import { SearchInputResults } from "./search-input-results"

export const SearchInput = ({
    searchInputOpen,
    searchInputResults,
    setSearchInputOpen,
    searchValue,
    setSearchValue,
}) => {
    return (
        <div className='search-input-container'>
            <div
                className='search-input'
                onClick={() => {
                    setSearchInputOpen(!searchInputOpen)
                }}
            >
                <SearchSvg />
                <Input
                    placeholder='Искать'
                    value={searchValue}
                    onChange={(e) => {
                        setSearchValue(e.target.value)
                    }}
                />
            </div>
            {searchInputOpen && (
                <SearchInputResults searchInputResults={searchInputResults} />
            )}
        </div>
    )
}
export default SearchInput
