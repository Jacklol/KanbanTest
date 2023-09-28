import React, { useEffect, useState } from "react"
import SearchMenuItem from "./search-menu-item"
import { SearchMenuItemFilter } from "./search-menu-item-filter"
import { filtersDataArray } from "../data/filters"

export const SearchMenu = ({
    setPreferencesOpen,
    selectedPreferences,
    setResultsListItems,
    resultsListItems,
    setResultsListOpen,
}) => {
    const [selectedItem, setSelectedItem] = useState(null)
    const [searchMenuOpen, setSearchMenuOpen] = useState(false)
    const [searchMenuItems, setSearchMenuItems] = useState(filtersDataArray)
    const handleMenuItemClick = (index) => {
        setSelectedItem(searchMenuItems[index])
        setSearchMenuOpen(!searchMenuOpen)
    }
    return (
        <div className='search-menu-container'>
            <div className='search-menu medium'>
                <SearchMenuItem
                    setPreferencesOpen={setPreferencesOpen}
                    handleMenuItemClick={handleMenuItemClick}
                    selectedPreferences={selectedPreferences}
                    strong
                />
                {searchMenuItems?.map((searchMenuItem, index) => (
                    <SearchMenuItem
                        key={index}
                        svg={searchMenuItem.iconUrl}
                        title={searchMenuItem.title}
                        index={index}
                        handleMenuItemClick={handleMenuItemClick}
                    />
                ))}
            </div>
            {searchMenuOpen && selectedItem && (
                <SearchMenuItemFilter
                    selectedItem={selectedItem}
                    setSearchMenuOpen={setSearchMenuOpen}
                    setResultsListItems={setResultsListItems}
                    resultsListItems={resultsListItems}
                    setResultsListOpen={setResultsListOpen}
                />
            )}
        </div>
    )
}

export default SearchMenu
