import React from 'react';
import SearchInputResultsItem from './search-input-results-item';
import SearchInputResultsNoItem from './search-input-results-no-item';
import RoundedReturn from './rounded-return';

export const SearchInputResults = ({
  searchInputResults,
  setSearchInputOpen,
  clearSearchInput,
}) => {
  return (
    <div className='search-input-results-container-overflow'>
      <div
        className={`search-input-results-container ${
          searchInputResults.length <= 0 && 'no-items'
        }`}
      >
        {searchInputResults.map((searchInputResult, key) => (
          <SearchInputResultsItem
            key={key}
            svg={searchInputResult.svg}
            title={searchInputResult.name}
            location={searchInputResult.region}
            eventTypeId={searchInputResult.eventTypeId}
          />
        ))}
        {searchInputResults.length <= 0 && <SearchInputResultsNoItem />}
        <div
          className={`bottom_overlay-buttons 
        `}
        >
          <RoundedReturn clearSearchInput={clearSearchInput} setSearchInputOpen={setSearchInputOpen} />
        </div>
      </div>
    </div>
  );
};
