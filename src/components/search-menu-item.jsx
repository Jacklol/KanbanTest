import React from "react"

export const SearchMenuItem = ({
    svg,
    title,
    border,
    strong,
    setPreferenciesOpen,
}) => {
    const handleSearchMenuItemClick = () => {
        if (setPreferenciesOpen) {
            setPreferenciesOpen(true)
        }
    }
    return (
        <div
            className={`search-menu-item${border ? " border-bottom" : ""}`}
            onClick={handleSearchMenuItemClick}
        >
            {svg}
            <h3 className={`search-menu-item-title${strong ? " strong" : ""}`}>
                {title}
            </h3>
        </div>
    )
}

export default SearchMenuItem
