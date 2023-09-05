import React from "react";
import { SearchMenuItemEducationSvg } from "../assets/svgs/search-menu-item-education";
import { SearchMenuItemGamesSvg } from "../assets/svgs/search-menu-item-games";
import { SearchMenuItemTourSvg } from "../assets/svgs/search-menu-item-tour";
import { SearchMenuItemTournamentSvg } from "../assets/svgs/search-menu-item-tournament";

export default function SearchInputResultsItem({
  svg,
  title,
  location,
  eventTypeId,
}) {
  const mapSvg = (eventTypeId) => {
    switch (eventTypeId) {
      case 1:
        return <SearchMenuItemGamesSvg />;
      case 2:
        return <SearchMenuItemEducationSvg />;
      case 3:
        return <SearchMenuItemTourSvg />;
      case 4:
        return <SearchMenuItemTournamentSvg />;
      default:
        return <SearchMenuItemGamesSvg />;
    }
  };
  return (
    <div className="search-input-results-item-container">
      <div className="search-input-results-item-svg">{mapSvg(eventTypeId)}</div>
      <div className="search-input-results-item-content">
        <h3>{title}</h3>
        <p>{location}</p>
      </div>
    </div>
  );
}
