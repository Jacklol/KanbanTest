import React from "react"
import SearchMenuItem from "./search-menu-item"
import { SearchMenuItemPreferenciesSvg } from "./search-menu-item-preferencies-svg"
import { RussiaSvg } from "../assets/svgs/russia"
import { SearchMenuItemGamesSvg } from "../assets/svgs/search-menu-item-games"
import { SearchMenuItemEducationSvg } from "../assets/svgs/search-menu-item-education"
import { SearchMenuItemTourSvg } from "../assets/svgs/search-menu-item-tour"
import { SearchMenuItemTournamentSvg } from "../assets/svgs/search-menu-item-tournament"

export const SearchMenu = ({ setPreferenciesOpen }) => {
    const searchMenuItems = [
        {
            svg: <SearchMenuItemPreferenciesSvg svg={<RussiaSvg />} />,
            title: "Россия/Рубль",
            border: true,
            strong: true,
            setPreferenciesOpen: setPreferenciesOpen,
        },
        {
            svg: <SearchMenuItemGamesSvg />,
            title: "Игра. Отдых. Услуги",
            border: true,
        },
        {
            svg: <SearchMenuItemEducationSvg />,
            title: "Обучение. Тренеры",
            border: true,
        },
        { svg: <SearchMenuItemTourSvg />, title: "Туры. Гиды", border: true },
        {
            svg: <SearchMenuItemTournamentSvg />,
            title: "Соревнования. Турниры",
        },
    ]
    return (
        <div className='search-menu'>
            {searchMenuItems.map((searchMenuItem, key) => (
                <SearchMenuItem
                    key={key}
                    svg={searchMenuItem.svg}
                    title={searchMenuItem.title}
                    border={searchMenuItem.border}
                    strong={searchMenuItem.strong}
                    setPreferenciesOpen={searchMenuItem.setPreferenciesOpen}
                />
            ))}
        </div>
    )
}

export default SearchMenu
