import React, { useState } from "react"
import { ClosePopupLine } from "../assets/svgs/close-popup-line"
import SearchInput from "./search-input"
import { SearchMenu } from "./search-menu"
import SearchMenuItemPreferences from "./search-menu-item-preferences"
import RoundedReturn from "./rounded-return"
import { SearchMenuItemGamesSvg } from "../assets/svgs/search-menu-item-games"
import { SearchMenuItemEducationSvg } from "../assets/svgs/search-menu-item-education"
import { SearchMenuItemTourSvg } from "../assets/svgs/search-menu-item-tour"
import { SearchMenuItemTournamentSvg } from "../assets/svgs/search-menu-item-tournament"
import { useEffect } from "react"

export const Search = ({ setShowSearch }) => {
    const [preferensiesOpen, setPreferencesOpen] = useState(false)
    const [gamesOpen, setGamesOpen] = useState(false)
    const [educationOpen, setEducationOpen] = useState(false)
    const [tourOpen, setTourOpen] = useState(false)
    const [tournamentOpen, setTournamentOpen] = useState(false)
    const [searchInputOpen, setSearchInputOpen] = useState(false)
    const [searchValue, setSearchValue] = useState(" ")
    const [searchResult, setSearchResult] = useState([])
    const clearSearchInput = () => {
        setSearchValue("")
    }

    useEffect(() => {
        const fetchData = async () => {
            const data = await fetch(
                `${process.env.REACT_APP_API_URL}/search?term=${searchValue}`
            )
            const result = await data.json()
            setSearchResult(result.data)
        }
        fetchData()
    }, [searchValue])

    return (
        <div className='search-container'>
            <ClosePopupLine setShowSearch={setShowSearch} />
            <div className='search'>
                <div className='search-container-overflow'>
                    <SearchInput
                        searchInputOpen={searchInputOpen}
                        searchInputResult={searchResult}
                        setSearchInputOpen={setSearchInputOpen}
                        searchValue={searchValue}
                        setSearchValue={setSearchValue}
                    />
                    <SearchMenu setPreferencesOpen={setPreferencesOpen} />
                </div>
            </div>
            {preferensiesOpen && (
                <SearchMenuItemPreferences
                    setPreferencesOpen={setPreferencesOpen}
                />
            )}
            {searchInputOpen && (
                <RoundedReturn
                    setSearchInputOpen={setSearchInputOpen}
                    clearSearchInput={clearSearchInput}
                />
            )}
        </div>
    )
}

export default Search
