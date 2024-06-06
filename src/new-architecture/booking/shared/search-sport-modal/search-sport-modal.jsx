import React, { useContext, useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { search } from '../../../../actions/search';
import { SearchInput } from '../../../../components';
import { StateContext } from '../../../../components/state-provider';
import { searchSelector } from '../../../../selectors/search';
import { DraggableModal } from '../../../shared/modal';
import { px } from '../../../utils';

export const SearchSportModal = () => {
  const [searchValue, setSearchValue] = useState('');
  const [searchInputOpen, setSearchInputOpen] = useState(false);
  const dispatch = useDispatch();
  const searchedData = useSelector(searchSelector);
  const { showSearch, setShowSearch } = useContext(StateContext);

  useEffect(() => {
    dispatch(search(searchValue));
  }, [searchValue]);

  return (
    <DraggableModal onClose={() => {}}>
      <div
        style={{
          paddingLeft: px(15),
          paddingRight: px(15),
        }}
      >
        <SearchInput
          searchInputOpen={searchInputOpen}
          searchInputResult={searchedData}
          setSearchInputOpen={setSearchInputOpen}
          searchValue={searchValue}
          setSearchValue={setSearchValue}
          clearSearchInput={() => {
            setSearchValue('');
          }}
          setShowSearch={setShowSearch}
          type="competitions"
          handler={competitionsId => {
            // TODO: send to back id competitions
            console.log(competitionsId);
          }}
        />
      </div>
    </DraggableModal>
  );
};

export default SearchSportModal;
