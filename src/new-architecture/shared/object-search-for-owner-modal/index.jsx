import React, { useEffect, useState } from 'react';

import { useDebounce } from '../../hooks';
import { DraggableModal } from '../modal';
import SearchInput from '../search-input';
import { objectSearchForOwnerModalStyles } from './styles';
import { searchByObject } from '@api/search';

export const ObjectSearchForOwnerModal = ({
  objectId = null,
  show = false,
  onClose = () => {},
}) => {
  const [search, setSearch] = useState('');
  const [searchResult, setSearchResult] = useState([]);
  const debouncedSearch = useDebounce(search, 250);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    const getData = async () => {
      if (debouncedSearch === '' || objectId === null) {
        return;
      }
      const data = await searchByObject({
        id: objectId,
        params: { term: debouncedSearch },
        signal,
      });
    };
    getData();

    return () => controller.abort();
  }, [debouncedSearch, objectId]);

  return show ? (
    <DraggableModal onClose={onClose}>
      <div style={objectSearchForOwnerModalStyles.root}>
        <SearchInput value={search} setValue={setSearch} />
      </div>
    </DraggableModal>
  ) : null;
};

export default ObjectSearchForOwnerModal;
