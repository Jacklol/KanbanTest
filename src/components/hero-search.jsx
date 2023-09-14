import React from "react"
import { Input } from "./input"
import SearchSvg from "../assets/svgs/search"

export const HeroSearch = ({ setShowSearch, toggleLockClass }) => {
    return (
        <div className='hero_search' onClick={() => setShowSearch(true)}>
            <SearchSvg />
            <Input
                placeholder='Предпочтения'
                readOnly
                toggleLockClass={toggleLockClass}
            />
        </div>
    )
}

export default HeroSearch
