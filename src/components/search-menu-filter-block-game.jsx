import React from "react"
import Checkbox from "./checkbox"

export const SearchMenuFilterBlockGame = () => {
    return (
        <div className='search-menu-filter-block-game'>
            <div className='search-menu-filter-block-game-content'>
                <div className='search-menu-filter-block-game-svg'></div>
                <div>
                    <h3>Игра</h3>
                    <p>Спортивная</p>
                </div>
            </div>
            <Checkbox />
        </div>
    )
}
