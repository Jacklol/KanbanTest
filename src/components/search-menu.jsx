import React, { useState } from "react"
import SearchMenuItem from "./search-menu-item"
import { SearchMenuItemPreferenciesSvg } from "./search-menu-item-preferencies-svg"
import { RussiaSvg } from "../assets/svgs/russia"
import { SearchMenuItemGamesSvg } from "../assets/svgs/search-menu-item-games"
import { SearchMenuItemEducationSvg } from "../assets/svgs/search-menu-item-education"
import { SearchMenuItemTourSvg } from "../assets/svgs/search-menu-item-tour"
import { SearchMenuItemTournamentSvg } from "../assets/svgs/search-menu-item-tournament"
import { SearchMenuItemFilter } from "./search-menu-item-filter"

export const SearchMenu = ({
    setPreferenciesOpen,
    gamesOpen,
    setGamesOpen,
}) => {
    const [selectedItem, setSelectedItem] = useState(null)
    const [searchMenuOpen, setSearchMenuOpen] = useState(false)
    const searchMenuItems = [
        {
            svg: <SearchMenuItemPreferenciesSvg svg={<RussiaSvg />} />,
            title: { country: "Россия", currency: "рубль" },
            border: true,
            strong: true,
            setPreferenciesOpen: setPreferenciesOpen,
        },
        {
            svg: <SearchMenuItemGamesSvg />,
            title: "Игра. Отдых. Услуги",
            popupTitle: "Игра. Отдых. Услуги",
            border: true,
            games: true,
        },
        {
            svg: <SearchMenuItemEducationSvg />,
            title: "Обучение. Тренеры",
            popupTitle: "Гиды. Туры. Обучение",
            border: true,
        },
        {
            svg: <SearchMenuItemTourSvg />,
            title: "Туры. Гиды",
            border: true,
            popupTitle: "Гиды. Туры. Обучение",
        },
        {
            svg: <SearchMenuItemTournamentSvg />,
            popupTitle: "Турниры. Соревнования",
            title: "Соревнования. Турниры",
            popupTitle: "Турниры. Соревнования",
        },
    ]

    const handleMenuItemClick = (index) => {
        setSelectedItem(searchMenuItems[index])
        setSearchMenuOpen(!searchMenuOpen)
    }
    return (
        <div className='search-menu-container'>
            <div className='search-menu'>
                {searchMenuItems.map((searchMenuItem, index) => (
                    <SearchMenuItem
                        key={index}
                        svg={searchMenuItem.svg}
                        title={searchMenuItem.title}
                        border={searchMenuItem.border}
                        strong={searchMenuItem.strong}
                        setPreferenciesOpen={searchMenuItem.setPreferenciesOpen}
                        index={index}
                        handleMenuItemClick={handleMenuItemClick}
                    />
                ))}
            </div>
            {searchMenuOpen && selectedItem && (
                <SearchMenuItemFilter
                    selectedItem={selectedItem}
                    setSearchMenuOpen={setSearchMenuOpen}
                    gamesOpen={gamesOpen}
                    setGamesOpen={setGamesOpen}
                />
            )}
        </div>
    )
}

export default SearchMenu
