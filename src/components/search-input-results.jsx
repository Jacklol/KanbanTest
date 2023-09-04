import React from "react"
import SearchInputResultsItem from "./search-input-results-item"

export const SearchInputResults = ({ searchInputResults }) => {
    return (
        <div className='search-input-results-container'>
            {searchInputResults.map((searchInputResult) => (
                <SearchInputResultsItem
                    svg={searchInputResult.svg}
                    title={searchInputResult.title}
                    location={searchInputResult.location}
                />
            ))}
        </div>
    )
}
