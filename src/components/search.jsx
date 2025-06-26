/* eslint-disable import/no-cycle */
import React, { useContext, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { useDebounce } from '@/new-architecture/hooks';

import { search, searchCompetition } from '../actions/search';
import { searchCompetitionSelector, searchSelector } from '../selectors/search';
import { ResultsList } from './results-list';
import { SearchInput } from './search-input';
import { SearchMenu } from './search-menu';
import { StateContext } from './state-provider';

export const Search = ({
  searchMenuOpen,
  setSearchMenuOpen,
  setShowSearch,
  sport,
  reservation,
  handler,
}) => {
  const { selectedPreferences, resultsListOpen, setResultsListOpen } = useContext(StateContext);
  const [searchInputOpen, setSearchInputOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const debouncedSearchValue = useDebounce(searchValue, 250);
  const [resultsListItems, setResultsListItems] = useState([]);
  const dispatch = useDispatch();
  const searchedData = useSelector(sport ? searchCompetitionSelector : searchSelector);

  console.log('searchedData', searchedData);

  const clearSearchInput = () => {
    setSearchValue('');
  };

  useEffect(() => {
    if (sport) dispatch(searchCompetition(debouncedSearchValue));
    else dispatch(search(debouncedSearchValue));
  }, [debouncedSearchValue, dispatch, sport]);

  return (
    <>
      <div className="search">
        <SearchInput
          searchInputOpen={searchInputOpen}
          searchInputResult={searchedData}
          setSearchInputOpen={setSearchInputOpen}
          searchValue={searchValue}
          setSearchValue={setSearchValue}
          clearSearchInput={clearSearchInput}
          setShowSearch={setShowSearch}
          sport={sport}
          reservation={reservation}
          handler={handler}
        />

        {!sport && (
          <SearchMenu
            selectedPreferences={selectedPreferences}
            setResultsListItems={setResultsListItems}
            resultsListItems={resultsListItems}
            setResultsListOpen={setResultsListOpen}
            searchMenuOpen={searchMenuOpen}
            setSearchMenuOpen={setSearchMenuOpen}
          />
        )}
      </div>

      {resultsListOpen && (
        <ResultsList
          resultsListItems={resultsListItems}
          setResultsListOpen={setResultsListOpen}
          searchInputOpen={searchInputOpen}
          searchInputResult={searchedData}
          setSearchInputOpen={setSearchInputOpen}
          searchValue={searchValue}
          setSearchValue={setSearchValue}
        />
      )}
    </>
  );
};

export default Search;
