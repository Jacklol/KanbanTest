import { searchByObject } from '@api/search';
import RegistrationCardModal from '@components/registration-card-modal';
import { px } from '@constants/Px';
import { eventObjectSelector } from '@selectors/get-event';
import TypesIcon from '@types/TypesIcon';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router';

import { PlaceTypes } from '@/new-architecture/booking/constants/types';

import { useDebounce } from '../../hooks';
import { CircleButton } from '../circle-button';
import { Icon } from '../icon';
import { ClubCardViewModal, Modal } from '../modal';
import { ScrollButtonsContainer } from '../scroll-buttons-container';
import SearchInput from '../search-input';
import BannerContainer from './banner-container';
import OwnerObjectSearchOnboarding from './components/search-oboarding';
import OwnerObjectSearchPlaceholder from './components/search-placeholder';
import ObjectOwnerSearchResultItem from './components/search-result-item';
import UserSearchResultItem from './components/user-search-result-item';
import { objectSearchForOwnerModalStyles } from './styles';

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

  const event = useSelector(eventObjectSelector);

  const [search, setSearch] = useState('');
  const [searchResult, setSearchResult] = useState(INITIAL_SEARCH_RESULT);
  const debouncedSearch = useDebounce(search, 250);
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [selectedClubCardId, setSelectedClubCardId] = useState(null);

  const clearSearch = useCallback(() => {
    setSearch('');
    setSearchResult(INITIAL_SEARCH_RESULT);
  }, []);

  const onChangeSearch = value => {
    setSearch(value);
    if (value.length === 0) {
      clearSearch();
    }
  };

  const selectedClubCardData = useMemo(() => {
    if (selectedClubCardId !== null) {
      const foundClubCard = searchResult.clubCards.find(
        clubCard => clubCard.id === selectedClubCardId,
      );
      if (foundClubCard) {
        return { ...foundClubCard, cardData: { ...foundClubCard.cardData, event } };
      }
      return null;
    }
    return null;
  }, [selectedClubCardId, searchResult.clubCards, event]);

  const isSearchResult = useMemo(
    () => Object.values(searchResult).some(el => el.length),
    [searchResult],
  );

  const onClickUser = id => {
    setSelectedUserId(id);
  };

  const onClickReservation = id => {
    navigate(`/booking/${objectId}/reservation/${id}`);
    onClose();
  };

  const closeUserModal = () => setSelectedUserId(null);

  const closeClubCardModal = () => setSelectedClubCardId(null);

  const handleChangeClubHolder = data => {
    setSearchResult(prev => ({
      ...prev,
      clubCards: prev.clubCards.map(clubCard =>
        clubCard.id === selectedClubCardId
          ? { ...clubCard, holderData: { ...clubCard.holderData, ...data } }
          : clubCard,
      ),
    }));
  };

  const onClickClubCard = id => {
    setSelectedClubCardId(id);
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
      const resultData = result?.data?.data;
      const data = resultData
        ? {
            ...resultData,
            clubCards: resultData.clubCards.flatMap(clubCard =>
              clubCard.club_card_holders.map(cardHolder => ({
                cardData: clubCard,
                holderData: cardHolder,
                id: cardHolder.id,
              })),
            ),
          }
        : INITIAL_SEARCH_RESULT;
      setSearchResult(data);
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
          setValue={onChangeSearch}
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
            Icon={
              <Icon
                type={TypesIcon.HUMAN}
                viewBox="0 0 29.008 31.983"
                width={px(24.13)}
                height={px(26.85)}
              />
            }
            onClick={() => {
              onClickUser(user.id);
            }}
          />
        ))}
        {searchResult.reservations.map(reservation => {
          const { location, name, number, place, objects, services } =
            reservation.section?.[0]?.section ?? {};
          const sectorConditions = [
            ...(place?.map(item => item.name) || []),
            ...(objects || []),
            ...(services || []),
          ];

          const sectorTypes = sectorConditions.reduce(
            (acc, curr) =>
              acc +
              (PlaceTypes[curr]?.length > 0
                ? `${acc.length > 0 ? ', ' : ''}${PlaceTypes[curr]}`
                : ''),
            '',
          );
          console.log('reservation', reservation);

          return (
            <ObjectOwnerSearchResultItem
              key={reservation.id}
              title={`№: ${reservation.id}`}
              subtitle={
                `${reservation.section?.[0]?.section.type === 'SERVICE' ? '' : 'Сектор'} ${reservation.section?.[0]?.section.type === 'SERVICE' ? '' : reservation.section?.[0]?.section.number}${sectorTypes?.length > 0 && reservation.section?.[0]?.section.type !== 'SERVICE' ? ',' : ''} ${sectorTypes}` ??
                '-'
              }
              Icon={
                <Icon
                  type={TypesIcon.BOOKING_CHEARE_BLACK_FAT}
                  viewBox="0 0 29.008 31.983"
                  width={px(24.13)}
                  height={px(26.85)}
                />
              }
              onClick={() => onClickReservation(reservation.id)}
            />
          );
        })}
        {searchResult.clubCards.map(clubCard => (
          <ObjectOwnerSearchResultItem
            key={clubCard.id}
            title={`№: ${clubCard.id}`}
            subtitle={`${clubCard.holderData.profile?.surname || ''} ${clubCard.holderData.profile?.name}`.trim()}
            Icon={
              <Icon
                type={TypesIcon.CLUBCARTS}
                viewBox="0 0 27.41 19.172"
                width={px(27.41)}
                height={px(19.17)}
              />
            }
            onClick={() => onClickClubCard(clubCard.id)}
          />
        ))}
      </div>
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
      <RegistrationCardModal
        isOpen={selectedUserId !== null}
        onClose={closeUserModal}
        data={{ profileId: selectedUserId, eventId: objectId }}
        modalStyle={{ overflowY: 'auto' }}
      />
      {selectedClubCardId === null ? null : (
        <ClubCardViewModal
          showCardTypeView={selectedClubCardId !== null}
          onClose={closeClubCardModal}
          data={selectedClubCardData?.cardData || null}
          cardHolderId={selectedClubCardData?.holderData || null}
          setCardHolderId={handleChangeClubHolder}
        />
      )}
    </Modal>
  );
};

export default ObjectSearchForOwnerModal;
