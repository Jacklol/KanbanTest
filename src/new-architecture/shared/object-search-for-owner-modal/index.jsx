import { searchByObject } from '@api/search';
import React, { useEffect, useState } from 'react';

import { useDebounce } from '../../hooks';
import { Modal } from '../modal';
import SearchInput from '../search-input';
import { objectSearchForOwnerModalStyles } from './styles';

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
      setSearchResult(data);
    };
    getData();

    return () => controller.abort();
  }, [debouncedSearch, objectId]);

  return (
    <Modal show={show} onClose={onClose}>
      <div style={objectSearchForOwnerModalStyles.root}>
        <SearchInput value={search} setValue={setSearch} />
      </div>
    </Modal>
  );
};

export default ObjectSearchForOwnerModal;
