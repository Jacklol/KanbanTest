import { searchByObject } from '@api/search';
import { px } from '@constants/Px';
import TypesIcon from '@types/TypesIcon';
import React, { Fragment, useEffect, useState } from 'react';

import { useDebounce } from '../../hooks';
import { Icon } from '../icon';
import { Modal } from '../modal';
import RegistrationCardModal from '../modal/components/registration-card-modal/registration-card-modal';
import SearchInput from '../search-input';
import UserSearchResultItem from './components/user-search-result-item';
import ObjectOwnerSearchResultItem from './components/user-search-result-item/search-result-item';
import { objectSearchForOwnerModalStyles } from './styles';
import { useNavigate } from 'react-router';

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
  const navigate = useNavigate();

  const [search, setSearch] = useState('');
  const [searchResult, setSearchResult] = useState(INITIAL_SEARCH_RESULT);
  const debouncedSearch = useDebounce(search, 250);
  const [selectedUserId, setSelectedUserId] = useState(null);

  const closeUserModal = () => setSelectedUserId(null);

  const onClickUser = id => {
    setSelectedUserId(id);
  };

  const onCLickReservation = id => {
    navigate(`/booking/${objectId}/reservation/${id}`);
  };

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
    <Modal
      show={show}
      onClose={onClose}
      style={objectSearchForOwnerModalStyles.draggableModal}
      popupLineStyle={objectSearchForOwnerModalStyles.popupLineStyle}
    >
      <div style={objectSearchForOwnerModalStyles.root}>
        <SearchInput
          value={search}
          setValue={setSearch}
          containerStyle={objectSearchForOwnerModalStyles.searchContainer}
        />
        {searchResult.users?.map(user => (
          <UserSearchResultItem
            key={user.id}
            id={user.id}
            avatarUrl={user?.avatar?.url}
            firstName={user.name}
            lastName={user.surname}
            onClick={() => {
              onClickUser(user.id);
            }}
          />
        ))}
        {searchResult.reservations.map(reservation => (
          <ObjectOwnerSearchResultItem
            key={reservation.id}
            title={`ID: ${reservation.id}`}
            Icon={
              <Icon
                type={TypesIcon.BOOKING_CHEARE_BLACK}
                viewBox="0 0 29.008 31.983"
                width={px(24.13)}
                height={px(26.85)}
              />
            }
            onClick={() => onCLickReservation(reservation.id)}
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
