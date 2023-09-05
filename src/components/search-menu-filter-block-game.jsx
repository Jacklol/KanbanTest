import React from "react"
import Checkbox from "./checkbox"

export const SearchMenuFilterBlockGame = ({ filter }) => {
    console.log(filter)
    return (
        <div className='search-menu-filter-block-game'>
            {filter.options.map((option) => {
                return (
                    <div className='search-menu-filter-block-game-item'>
                        <div className='search-menu-filter-block-game-content'>
                            <div className='search-menu-filter-block-game-svg'></div>
                            <div>
                                <h3>{option.title}</h3>
                                <p>{option.label}</p>
                            </div>
                        </div>
                        <Checkbox />
                    </div>
                )
            })}
        </div>
    )
}
