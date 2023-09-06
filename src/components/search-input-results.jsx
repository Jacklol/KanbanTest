import React, { useEffect } from "react"
import SearchInputResultsItem from "./search-input-results-item"

export const SearchInputResults = ({ searchInputResults }) => {
    useEffect(() => {
        console.log(searchInputResults)
    })
    return (
        <div className='search-input-results-container-overflow'>
            <div className='search-input-results-container'>
                {searchInputResults.map((searchInputResult) => (
                    <SearchInputResultsItem
                        svg={searchInputResult.svg}
                        title={searchInputResult.name}
                        location={searchInputResult.region}
                        eventTypeId={searchInputResult.eventTypeId}
                    />
                ))}
            </div>
        </div>
    )
}
