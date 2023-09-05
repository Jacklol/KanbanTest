import React from "react"
export const SearchMenuItem = ({
    svg,
    title,
    border,
    strong,
    // setPreferencesOpen,
    handleMenuItemClick,
    index,
}) => {
    const handleSearchMenuItemClick = () => {
        if (handleMenuItemClick) {
            handleMenuItemClick(index)
        }
    }
    return (
        <div className='search-menu-item' onClick={handleSearchMenuItemClick}>
            <img src={`${process.env.REACT_APP_SITE_URL}${svg}`} />
            <h3 className={`search-menu-item-title${strong ? " strong" : ""}`}>
                {typeof title === "object"
                    ? `${title.country} / ${title.currency}`
                    : `${title}`}
            </h3>
        </div>
    )
}

export default SearchMenuItem
