import React from 'react';

import { px } from '../constants/Px';
import { CircleButton } from '../new-architecture/shared';
import { ScrollButtonsContainer } from '../new-architecture/shared/scroll-buttons-container/scroll-buttons-container';
import { TypesIcon } from '../types/TypesIcon';
import { SearchInputResultsItem } from './search-input-results-item';
import { SearchInputResultsNoItem } from './search-input-results-no-item';

export const SearchInputResults = ({
  searchInputResults,
  setSearchInputOpen,
  clearSearchInput,
  setShowSearch,
  type = '',
  handler = null,
}) => {
  const { events, competitions, guides } = searchInputResults ?? {};
  const noResultsFound = () =>
    events?.length <= 0 && competitions.length <= 0 && guides.length <= 0;

  const renderResultItem = objectResult => {
    if (objectResult) {
      return objectResult
        .filter(result => !result.deletedAt)
        .map(searchInputResult => (
          <SearchInputResultsItem
            key={searchInputResult.id}
            svg={searchInputResult.svg}
            title={searchInputResult.name}
            location={
              searchInputResult.EventContact ||
              searchInputResult.contacts ||
              searchInputResult.contact
            }
            object={searchInputResult}
            eventTypeId={searchInputResult.eventTypeId}
            setShowSearch={setShowSearch}
            handler={handler}
          />
        ));
    }
    return null;
  };

  return (
    <div className="search-input-results-container-overflow">
      <div className={`search-input-results-container ${noResultsFound() ?? 'no-items'}`}>
        {type ? (
          renderResultItem(searchInputResults?.[type])
        ) : (
          <>
            {renderResultItem(searchInputResults?.events)}
            {renderResultItem(searchInputResults?.guides)}
            {renderResultItem(searchInputResults?.competitions)}
          </>
        )}
        {noResultsFound() ?? <SearchInputResultsNoItem />}
      </div>
      <ScrollButtonsContainer>
        <CircleButton
          onClick={() => {
            setSearchInputOpen(false);
            clearSearchInput();
          }}
          icon={{
            type: TypesIcon.ROUNDEDRETURN,
            viewBox: '0 0 28.451 26.164',
            width: px(28.451),
            height: px(26.164),
            className: 'text-[#0a84fe]',
            fill: '#0a84fe',
          }}
        />
      </ScrollButtonsContainer>
    </div>
  );
};
