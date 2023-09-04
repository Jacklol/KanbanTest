import React, { useState } from "react"
import { SearchMenuFilterBlockItem } from "./search-menu-filter-block-item"

export const SearchMenuFilterBlock = () => {
    const [filterItemActive, setFilterItemActive] = useState(false)
    return (
        <div className='search-menu-filter-block'>
            <div className='search-menu-filter-block-top'>
                <h4>Скидки. Акции</h4>
                <div className='search-menu-filter-block-reset'>сбросить</div>
            </div>
            <div className='search-menu-filter-block-bottom'>
                <SearchMenuFilterBlockItem />
                <SearchMenuFilterBlockItem />
                <SearchMenuFilterBlockItem />
                <SearchMenuFilterBlockItem />
                <SearchMenuFilterBlockItem />
                <SearchMenuFilterBlockItem />
            </div>
        </div>
    )
}
