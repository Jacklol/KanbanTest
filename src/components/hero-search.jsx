import React from "react"
import { Input } from "./input"
import SearchSvg from "../assets/svgs/search"

export const HeroSearch = ({ setShowSearch }) => {
    return (
        <div className='hero_search' onClick={() => setShowSearch(true)}>
            <SearchSvg />
            <Input placeholder='Предпочтения' readOnly />
        </div>
    )
}

export default HeroSearch
