import { searchByObject } from '@api/search';
import React, { Fragment, useEffect, useState } from 'react';

import { useDebounce } from '../../hooks';
import { Modal } from '../modal';
import SearchInput from '../search-input';
import UserSearchResultItem from './components/user-search-result-item';
import { objectSearchForOwnerModalStyles } from './styles';
import RegistrationCardModal from '../modal/components/registration-card-modal/registration-card-modal';

const INITIAL_SEARCH_RESULT = {
  users: [],
  reservations: [],
  clubCards: [],
};

export const ObjectSearchForOwnerModal = ({
  objectId = null,
  show = false,
  onClose = () => {},
}) => {
  const [search, setSearch] = useState('');
  const [searchResult, setSearchResult] = useState(INITIAL_SEARCH_RESULT);
  const debouncedSearch = useDebounce(search, 250);
  const [selectedUserId, setSelectedUserId] = useState(null);

  const closeUserModal = () => setSelectedUserId(null);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    const getData = async () => {
      if (debouncedSearch === '' || objectId === null) {
        return;
      }
      const result = await searchByObject({
        id: objectId,
        params: { term: debouncedSearch },
        signal,
      });
      setSearchResult(result?.data?.data || INITIAL_SEARCH_RESULT);
    };
    getData();

    return () => controller.abort();
  }, [debouncedSearch, objectId]);

  return (
    <Modal show={show} onClose={onClose}>
      <div style={objectSearchForOwnerModalStyles.root}>
        <SearchInput value={search} setValue={setSearch} />
        {searchResult.users?.map(user => (
          <UserSearchResultItem
            key={user.id}
            id={user.id}
            avatarUrl={user?.avatar?.url}
            firstName={user.name}
            lastName={user.surname}
            onClick={() => {
              setSelectedUserId(user.id);
            }}
          />
        ))}
      </div>
      <RegistrationCardModal
        isOpen={selectedUserId !== null}
        onClose={closeUserModal}
        data={{ profileId: selectedUserId, eventId: objectId }}
        modalStyle={{ overflowY: 'auto' }}
      />
    </Modal>
  );
};

export default ObjectSearchForOwnerModal;
