import React from "react"
import Checkbox from "./checkbox"

export const SearchMenuFilterBlockGame = ({ filter }) => {
    return (
        <div className='search-menu-filter-block-game'>
            {filter.options.map((option, key) => {
                return (
                    <div
                        className='search-menu-filter-block-game-item'
                        key={key}
                    >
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
