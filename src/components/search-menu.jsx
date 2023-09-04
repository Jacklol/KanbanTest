import React, { useEffect, useState } from "react"
import SearchMenuItem from "./search-menu-item"
import { SearchMenuItemFilter } from "./search-menu-item-filter"

export const SearchMenu = ({ setPreferencesOpen }) => {
    const [selectedItem, setSelectedItem] = useState(null)
    const [searchMenuOpen, setSearchMenuOpen] = useState(false)
    const [searchMenuItems, setSearchMenuItems] = useState([])
    useEffect(() => {
        const fetchData = async () => {
            const request = await fetch("http://localhost:3001/api/event-type")
            const result = await request.json()
            setSearchMenuItems(result)
        }
        fetchData()
    }, [])
    const handleMenuItemClick = (index) => {
        setSelectedItem(searchMenuItems[index])
        setSearchMenuOpen(!searchMenuOpen)
    }
    console.log(selectedItem)

    return (
        <div className='search-menu-container'>
            <div className='search-menu'>
                <SearchMenuItem
                    setPreferencesOpen={setPreferencesOpen}
                    handleMenuItemClick={handleMenuItemClick}
                />
                {searchMenuItems.map((searchMenuItem, index) => (
                    <SearchMenuItem
                        key={index}
                        svg={`${process.env.REACT_APP_STATIC_URL}${searchMenuItem.iconUrl}`}
                        title={searchMenuItem.typeName}
                        strong={searchMenuItem.strong}
                        index={index}
                        handleMenuItemClick={handleMenuItemClick}
                    />
                ))}
            </div>
            {searchMenuOpen && selectedItem && (
                <SearchMenuItemFilter
                    selectedItem={selectedItem}
                    setSearchMenuOpen={setSearchMenuOpen}
                />
            )}
        </div>
    )
}

export default SearchMenu
