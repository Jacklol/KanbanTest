import React, { useState } from "react"
import { ClosePopupLine } from "../assets/svgs/close-popup-line"
import SearchInput from "./search-input"
import { SearchMenu } from "./search-menu"
import SearchMenuItemPreferencies from "./search-menu-item-preferencies"
import RoundedReturn from "./rounded-return"
import { SearchMenuItemGamesSvg } from "../assets/svgs/search-menu-item-games"
import { SearchMenuItemEducationSvg } from "../assets/svgs/search-menu-item-education"
import { SearchMenuItemTourSvg } from "../assets/svgs/search-menu-item-tour"
import { SearchMenuItemTournamentSvg } from "../assets/svgs/search-menu-item-tournament"

export const Search = ({ setShowSearch }) => {
    const [preferensiesOpen, setPreferenciesOpen] = useState(false)
    const [gamesOpen, setGamesOpen] = useState(false)
    const [educationOpen, setEducationOpen] = useState(false)
    const [tourOpen, setTourOpen] = useState(false)
    const [tournamentOpen, setTournamentOpen] = useState(false)
    const [searchInputOpen, setSearchInputOpen] = useState(false)
    const [searchValue, setSearchValue] = useState("")
    const clearSearchInput = () => {
        setSearchValue("")
    }
    const searchInputResults = [
        {
            svg: <SearchMenuItemGamesSvg />,
            title: "Москоу Кантри Клаб",
            location: "Г. о. Красногорск, р. п. Н…",
        },
        {
            svg: <SearchMenuItemEducationSvg />,
            title: "Сколково гольф",
            location: "Московская область",
        },
        {
            svg: <SearchMenuItemTourSvg />,
            title: "Емельян Пугачев",
            location: "Воронежская губерния",
        },
        {
            svg: <SearchMenuItemTournamentSvg />,
            title: "Спортакиада сильнейш…",
            location: "Тверская область, д. Ле…",
        },
    ]

    return (
        <div className='search-container'>
            <ClosePopupLine setShowSearch={setShowSearch} />
            <div className='search'>
                <div className='search-container-overflow'>
                    <SearchInput
                        searchInputOpen={searchInputOpen}
                        searchInputResults={searchInputResults}
                        setSearchInputOpen={setSearchInputOpen}
                        searchValue={searchValue}
                        setSearchValue={setSearchValue}
                    />
                    <SearchMenu
                        setPreferenciesOpen={setPreferenciesOpen}
                        gamesOpen={gamesOpen}
                        setGamesOpen={setGamesOpen}
                    />
                </div>
            </div>
            {preferensiesOpen && (
                <SearchMenuItemPreferencies
                    setPreferenciesOpen={setPreferenciesOpen}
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
