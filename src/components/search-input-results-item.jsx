import React from "react"

export default function SearchInputResultsItem({ svg, title, location }) {
    return (
        <div className='search-input-results-item-container'>
            <div className='search-input-results-item-svg'>{svg}</div>
            <div className='search-input-results-item-content'>
                <h3>{title}</h3>
                <p>{location}</p>
            </div>
        </div>
    )
}
