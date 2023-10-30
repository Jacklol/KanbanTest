import React from "react"
import { SearchMenuItemEducationSvg } from "../assets/svgs/search-menu-item-education"
import { SearchMenuItemGamesSvg } from "../assets/svgs/search-menu-item-games"
import { SearchMenuItemTourSvg } from "../assets/svgs/search-menu-item-tour"
import { SearchMenuItemTournamentSvg } from "../assets/svgs/search-menu-item-tournament"

export default function SearchInputResultsItem({
    svg,
    title,
    location,
    eventType,
}) {
    const mapSvg = (eventType) => {
        switch (eventType) {
            case "game":
                return <SearchMenuItemGamesSvg />
            case "guides_education":
                return <SearchMenuItemEducationSvg />
            case "tour":
                return <SearchMenuItemTourSvg />
            case "tournaments":
                return <SearchMenuItemTournamentSvg />
            default:
                return <SearchMenuItemGamesSvg />
        }
    }
    return (
        <div className='search-input-results-item-container'>
            <div className='search-input-results-item-svg'>
                {mapSvg(eventType)}
            </div>
            <div className='search-input-results-item-content'>
                <h3 className="line-clamp-1">{title}</h3>
                <p  className="line-clamp-1">{location}</p>
            </div>
        </div>
    )
}
