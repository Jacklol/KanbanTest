import React, { useContext, useEffect, useState } from "react";
import SearchMenuItem from "./search-menu-item";
import { SearchMenuItemFilter } from "./search-menu-item-filter";
import { filtersDataArray } from "../data/filters";
import { StateContext } from "./state-provider";
import { useNavigate } from "react-router";

export const SearchMenu = ({
  selectedPreferences,
  setResultsListItems,
  resultsListItems,
  setResultsListOpen,
  searchMenuOpen, 
  setSearchMenuOpen,
}) => {
  const navigate = useNavigate();
  const { selectedItem, setSelectedItem } = useContext(StateContext);

  const [searchMenuItems, setSearchMenuItems] = useState(filtersDataArray);
  const handleMenuItemClick = (index) => {
    setSelectedItem(searchMenuItems[index]);
    setSearchMenuOpen(!searchMenuOpen);
 
  };
  useEffect(() => {
    searchMenuOpen
      ? document.body.classList.add("overflow-hidden")
      : document.body.classList.remove("overflow-hidden");

    return () => document.body.classList.remove("overflow-hidden");
  }, [searchMenuOpen]);
  return (
    <div className="search-menu-container">
      <div className="search-menu medium">
        <SearchMenuItem
          isCountry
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
    </div>
  );
};

export default SearchMenu;
