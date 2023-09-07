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
import { ResultsList } from "./results-list"

export const Search = ({ setShowSearch, toggleLockClass }) => {
    const [preferencesOpen, setPreferencesOpen] = useState(false)
    const [searchInputOpen, setSearchInputOpen] = useState(false)
    const [searchValue, setSearchValue] = useState(" ")
    const [searchResult, setSearchResult] = useState([])
    const [resultsListOpen, setResultsListOpen] = useState(false)
    const [resultsListItems, setResultsListItems] = useState([])
    const [selectedPreferences, setSelectedPreferences] = useState({
        country: "Россия",
        currency: "Рубль",
        iconUrl: "/russia.png",
    })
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
            <ClosePopupLine
                setShowSearch={setShowSearch}
                toggleLockClass={toggleLockClass}
            />
            <div className='search'>
                <div className='search-container-overflow'>
                    <SearchInput
                        searchInputOpen={searchInputOpen}
                        searchInputResult={searchResult}
                        setSearchInputOpen={setSearchInputOpen}
                        searchValue={searchValue}
                        setSearchValue={setSearchValue}
                    />
                    <SearchMenu
                        setPreferencesOpen={setPreferencesOpen}
                        selectedPreferences={selectedPreferences}
                        setResultsListItems={setResultsListItems}
                        resultsListItems={resultsListItems}
                        setResultsListOpen={setResultsListOpen}
                    />
                </div>
            </div>
            {preferencesOpen && (
                <>
                    <SearchMenuItemPreferences
                        setPreferencesOpen={setPreferencesOpen}
                        setSelectedPreferences={setSelectedPreferences}
                    />
                </>
            )}
            {searchInputOpen && (
                <RoundedReturn
                    setSearchInputOpen={setSearchInputOpen}
                    clearSearchInput={clearSearchInput}
                />
            )}
            {resultsListOpen && (
                <ResultsList
                    resultsListItems={resultsListItems}
                    setResultsListOpen={setResultsListOpen}
                    searchInputOpen={searchInputOpen}
                    searchInputResult={searchResult}
                    setSearchInputOpen={setSearchInputOpen}
                    searchValue={searchValue}
                    setSearchValue={setSearchValue}
                />
            )}
        </div>
    )
}

export default Search
