import React from "react"
import { ClosePopupLine } from "../assets/svgs/close-popup-line"

export const Search = ({ setShowSearch }) => {
    return (
        <div className='search-container'>
            <ClosePopupLine setShowSearch={setShowSearch} />
            <div className='search'></div>
        </div>
    )
}

export default Search
