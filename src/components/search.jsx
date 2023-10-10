import React, { useEffect, useState } from "react"
import { ResultsList } from "./results-list"
import RoundedReturn from "./rounded-return"
import SearchInput from "./search-input"
import { SearchMenu } from "./search-menu"
import SearchMenuItemPreferences from "./search-menu-item-preferences"

export const Search = ({searchMenuOpen,setSearchMenuOpen }) => {
    const [preferencesOpen, setPreferencesOpen] = useState(false)
    const [searchInputOpen, setSearchInputOpen] = useState(false)
    const [searchValue, setSearchValue] = useState("")
    const [searchResult, setSearchResult] = useState([])
    const [resultsListOpen, setResultsListOpen] = useState(false)
    const [resultsListItems, setResultsListItems] = useState([])
    
    const [selectedPreferences, setSelectedPreferences] = useState({
        country: "Россия",
        currency: "рубль",
        svgUrl:'FLAGRUSSIAN',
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
    console.log('preferencesOpen',preferencesOpen)
    return (
        <>
            <div className='search'>
                <div className='search-container-overflow'>
                    <SearchInput
                        searchInputOpen={searchInputOpen}
                        searchInputResult={searchResult}
                        setSearchInputOpen={setSearchInputOpen}
                        searchValue={searchValue}
                        setSearchValue={setSearchValue}
                        clearSearchInput={clearSearchInput}
                    />
                    <SearchMenu
                        setPreferencesOpen={setPreferencesOpen}
                        selectedPreferences={selectedPreferences}
                        setResultsListItems={setResultsListItems}
                        resultsListItems={resultsListItems}
                        setResultsListOpen={setResultsListOpen}
                        searchMenuOpen={searchMenuOpen}
                        setSearchMenuOpen={setSearchMenuOpen}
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
        </>
    )
}

export default Search
