import React from "react"

export const SearchMenuItem = ({
    svg,
    title,
    border,
    strong,
    setPreferencesOpen,
    handleMenuItemClick,
    index,
    selectedPreferences,
}) => {
    const handleSearchMenuItemClick = () => {
        if (setPreferencesOpen) {
            setPreferencesOpen(true)
        } else if (handleMenuItemClick) {
            handleMenuItemClick(index)
        }
    }
    return (
        <div
            className={`search-menu-item${border ? " border-bottom" : ""}`}
            onClick={handleSearchMenuItemClick}
        >
            {title ? (
                <img src={`${process.env.REACT_APP_SITE_URL}${svg}`} />
            ) : (
                <img src={`${selectedPreferences.iconUrl}`} />
            )}
            <h3 className={`search-menu-item-title${strong ? " strong" : ""}`}>
                {title
                    ? `${title}`
                    : `${selectedPreferences.country} / ${selectedPreferences.currency}`}
            </h3>
        </div>
    )
}

export default SearchMenuItem
