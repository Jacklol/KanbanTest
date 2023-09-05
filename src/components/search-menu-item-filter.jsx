import React, { useEffect } from "react"
import { Button } from "./button"
import { SearchMenuFilterBlock } from "./search-menu-filter-block"
import { SearchMenuFilterBlockGame } from "./search-menu-filter-block-game"

export const SearchMenuItemFilter = ({
    selectedItem,
    setSearchMenuOpen,
    gamesOpen,
    setGamesOpen,
}) => {
    useEffect(() => {
        if (selectedItem.games) {
            setGamesOpen(true)
        } else {
            setGamesOpen(false)
        }
    }, [selectedItem.games])
    return (
        <div className='search-menu-item-filter-container'>
            <div
                className='search-menu-item-filter-close'
                onClick={() => {
                    setSearchMenuOpen(false)
                }}
            >
                <svg
                    xmlns='http://www.w3.org/2000/svg'
                    width='11.61'
                    height='19.762'
                    viewBox='0 0 11.61 19.762'
                >
                    <path
                        id='Контур_72'
                        data-name='Контур 72'
                        d='M112.773,9.11,103.978.316a1.083,1.083,0,0,0-1.529,0L101.8.963a1.082,1.082,0,0,0,0,1.529l7.385,7.385-7.393,7.393a1.084,1.084,0,0,0,0,1.529l.648.647a1.083,1.083,0,0,0,1.529,0l8.8-8.8a1.091,1.091,0,0,0,0-1.534Z'
                        transform='translate(113.088 19.762) rotate(180)'
                        fill='#0a84fe'
                    />
                </svg>
            </div>
            <div className='search-menu-item-filter-overflow'>
                <div className='search-menu-item-filter-content'>
                    <h2>{selectedItem.popupTitle}</h2>
                    <div className='search-menu-item-filter-horiz-slider'></div>
                    {gamesOpen && (
                        <div className='search-menu-item-filter-games'>
                            <SearchMenuFilterBlockGame />
                            <SearchMenuFilterBlockGame />
                            <SearchMenuFilterBlockGame />
                            <SearchMenuFilterBlockGame />
                        </div>
                    )}
                    <div className='search-menu-item-filter-items'>
                        <SearchMenuFilterBlock />
                    </div>
                    <Button>Применить</Button>
                </div>
            </div>
        </div>
    )
}
