import { searchByObject } from '@api/search';
import { px } from '@constants/Px';
import TypesIcon from '@types/TypesIcon';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router';

import { useDebounce } from '../../hooks';
import { CircleButton } from '../circle-button';
import { Icon } from '../icon';
import { Modal } from '../modal';
import RegistrationCardModal from '../modal/components/registration-card-modal/registration-card-modal';
import { ScrollButtonsContainer } from '../scroll-buttons-container';
import SearchInput from '../search-input';
import OwnerObjectSearchOnboarding from './components/search-oboarding';
import OwnerObjectSearchPlaceholder from './components/search-placeholder';
import ObjectOwnerSearchResultItem from './components/search-result-item';
import { objectSearchForOwnerModalStyles } from './styles';
import BannerContainer from './banner-container';
import UserSearchResultItem from './components/user-search-result-item';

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

  const isSearchResult = useMemo(
    () => Object.values(searchResult).some(el => el.length),
    [searchResult],
  );

  const clearSearch = useCallback(() => {
    setSearch('');
    setSearchResult(INITIAL_SEARCH_RESULT);
  }, []);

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

  useEffect(() => {
    if (show === false) {
      clearSearch();
    }
  }, [show, clearSearch]);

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
        {search.length === 0 && !isSearchResult ? (
          <BannerContainer>
            <OwnerObjectSearchOnboarding />
          </BannerContainer>
        ) : search.length > 0 && !isSearchResult ? (
          <BannerContainer>
            <OwnerObjectSearchPlaceholder />
          </BannerContainer>
        ) : null}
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
            subtitle={`${reservation.user?.surname || ''} ${reservation.user?.name}`}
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
      {search.length > 0 ? (
        <ScrollButtonsContainer>
          <CircleButton
            onClick={clearSearch}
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
      ) : null}
    </Modal>
  );
};

export default ObjectSearchForOwnerModal;
