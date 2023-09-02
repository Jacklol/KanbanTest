import React, { useState } from "react"
import { ClosePopupLine } from "../assets/svgs/close-popup-line"
import SearchInput from "./search-input"
import { SearchMenu } from "./search-menu"
import SearchMenuItemPreferencies from "./search-menu-item-preferencies"

export const Search = ({ setShowSearch }) => {
    const [preferensiesOpen, setPreferenciesOpen] = useState(true)
    const [gamesOpen, setGamesOpen] = useState(false)
    const [educationOpen, setEducationOpen] = useState(false)
    const [tourOpen, setTourOpen] = useState(false)
    const [tournamentOpen, setTournamentOpen] = useState(false)
    return (
        <div className='search-container'>
            <ClosePopupLine setShowSearch={setShowSearch} />
            <div className='search'>
                <div className='search-container-overflow'>
                    <SearchInput />
                    <SearchMenu setPreferenciesOpen={setPreferenciesOpen} />
                </div>
            </div>
            {preferensiesOpen && (
                <SearchMenuItemPreferencies
                    setPreferenciesOpen={setPreferenciesOpen}
                />
            )}
        </div>
    )
}

export default Search
