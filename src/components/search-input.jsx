import Input from '@components/input';
import { SearchInputResults } from '@components/search-input-results';
import { StateContext } from '@components/state-provider';
import { px } from '@constants/Px';
import { TypesIcon } from '@types/TypesIcon';
import { useContext } from 'react';

import { Icon } from '@/new-architecture/shared';

export const SearchInput = ({
  searchInputOpen,
  searchInputResult,
  setSearchInputOpen,
  searchValue,
  setSearchValue,
  clearSearchInput,
  setShowSearch,
  type = '',
  handler,
  sport,
  reservation,
}) => {
  const { dragControls } = useContext(StateContext);

  return (
    <div className="search-input-container">
      <div
        onPointerDown={e => {
          dragControls.start(e);
        }}
      >
        <div className="search-input">
          <Icon
            type={TypesIcon.BLACK_SEARCH}
            width={px(21.36)}
            height={px(21.36)}
            viewBox="0 0 21.357 21.358"
          />
          <Input
            placeholder="Искать..."
            value={searchValue}
            onChange={e => {
              setSearchValue(e.target.value);
              setSearchInputOpen(true);
            }}
          />
        </div>
      </div>
      {searchInputOpen && searchValue && (
        <SearchInputResults
          sport={sport}
          reservation={reservation}
          clearSearchInput={clearSearchInput}
          searchInputResults={searchInputResult}
          setSearchInputOpen={setSearchInputOpen}
          setShowSearch={setShowSearch}
          type={type}
          handler={handler}
        />
      )}
    </div>
  );
};
export default SearchInput;
