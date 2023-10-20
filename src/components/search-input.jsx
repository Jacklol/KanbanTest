import React, { useContext } from "react"
import SearchSvg from "../assets/svgs/search"
import Input from "./input"
import { SearchInputResults } from "./search-input-results"
import { StateContext } from "./state-provider"

export const SearchInput = ({
    searchInputOpen,
    searchInputResult,
    setSearchInputOpen,
    searchValue,
    setSearchValue,
    clearSearchInput
}) => {
    const {  dragControls } = useContext(StateContext);

    return (
        <div className='search-input-container'>
             <div onPointerDown={(e) => {
                            dragControls.start(e)
                        }}>
            <div className='search-input' >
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
