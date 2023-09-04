import React from "react"

export const SearchMenuItem = ({
    svg,
    title,
    border,
    strong,
    setPreferenciesOpen,
    handleMenuItemClick,
    index,
}) => {
    const handleSearchMenuItemClick = () => {
        if (setPreferenciesOpen) {
            setPreferenciesOpen(true)
        } else if (handleMenuItemClick) {
            handleMenuItemClick(index)
        }
    }
    return (
        <div
            className={`search-menu-item${border ? " border-bottom" : ""}`}
            onClick={handleSearchMenuItemClick}
        >
            {svg}
            <h3 className={`search-menu-item-title${strong ? " strong" : ""}`}>
                {typeof title === "object"
                    ? `${title.country} / ${title.currency}`
                    : `${title}`}
            </h3>
        </div>
    )
}

export default SearchMenuItem
