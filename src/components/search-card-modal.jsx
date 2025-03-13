import { debounce } from 'lodash';
import React, { useCallback, useState } from 'react';
import { useDispatch } from 'react-redux';

import { getProfileById } from '../actions/profile';
import { cardHolderFind, getCardHolder } from '../api/card-holder';
import { px } from '../constants/Px';
import { ClubCardViewModal } from '../new-architecture/shared/modal';
import { TypesIcon } from '../types/TypesIcon';
import { Button } from './button';
import { CustomAlert } from './custom-alert';
import { Icon } from './Icon';
import { PhoneInput } from './phoneInput';
import { Modal } from './portals';
import { ProfileClubCardsViewModal } from './profile-club-cards-view-modal';
import { StyledInput } from './styled-input';

export const SearchCardModal = ({ isOpen, onClose, buttonTitle, profileId }) => {
  const [showAlert, setShowAlert] = useState(false);
  const [notFoundAlert, setNotFoundAlert] = useState(false);
  const [searchNumberCardValue, setSearchNumberCardValue] = useState('');
  const [searchPhoneNumberValue, setSearchPhoneNumberValue] = useState('');
  const [searchProfileIdValue, setSearchProfileIdValue] = useState('');
  const [receivedСardHolder, setReceivedCardHolder] = useState([]);
  const [receivedProfileId, setReceivedProfileId] = useState([]);
  const [showCardTypeView, setShowCardTypeView] = useState(false);
  const [showProfileClubCardsView, setShowProfileClubCardsView] = useState(false);
  const dispatch = useDispatch();
  const [isValid, setIsValid] = useState(true);

  const onClickButtonGetProfileCardHolders = async () => {
    try {
      if (searchPhoneNumberValue === '' && searchProfileIdValue === '') {
        setShowAlert(true);
      } else {
        const formattedPhoneNumber = searchPhoneNumberValue.replaceAll(/\D/g, '');
        const response = await cardHolderFind({
          profileId: searchProfileIdValue,
          phone: formattedPhoneNumber,
        });

        if (response && response.data && response.data.length > 0) {
          setReceivedProfileId(response.data);
          setShowProfileClubCardsView(true);
          onClose();
        } else {
          setNotFoundAlert(true);
        }
      }
    } catch (error) {
      console.error('Error fetching card holder:', error);
    }
  };

  const onClickButtonGetCardHolder = async () => {
    try {
      if (searchNumberCardValue === '') {
        setShowAlert(true);
      } else {
        const response = await getCardHolder({ holderId: searchNumberCardValue });
        if (response && response.data) {
          setReceivedCardHolder(response.data);
          setShowCardTypeView(true);
        } else {
          setNotFoundAlert(true);
        }
      }
    } catch (error) {
      console.error('Error fetching card holder:', error);
    }
  };

  const handleClose = () => {
    onClose();
    setSearchNumberCardValue('');
  };

  const debouncedGetProfile = useCallback(
    debounce(async id => {
      const result = await dispatch(getProfileById({ id }));
      setIsValid(result?.payload?.status === 200);
    }, 300),
    [dispatch],
  );

  const inputHandler = e => {
    if (!profileId) {
      const idValue = e.target.value.replaceAll(/\D/g, '');
      setSearchProfileIdValue(idValue);
      debouncedGetProfile(idValue);
    }
  };

  console.log(
    'value',
    searchProfileIdValue || profileId
      ? `ID: ${profileId ?? searchProfileIdValue}`
      : profileId ?? searchProfileIdValue,
  );

  return (
    <>
      <Modal title="Клубные карты" isOpen={isOpen} onClose={handleClose} isLine>
        <div
          style={{
            padding: `${px(0)} ${px(15)} ${px(49)} ${px(15)}`,
          }}
        >
          <div
            style={{
              paddingTop: px(19),
              paddingBottom: px(18),
            }}
            className="flex items-center justify-center"
          >
            <Icon
              type={TypesIcon.BLACKSEARCH}
              viewBox="0 0 22.357 22.357"
              width={px(22.357)}
              height={px(22.357)}
              fill="#0a84fe"
            />
            <p
              style={{
                fontSize: px(32),
                lineHeight: px(43),
                paddingLeft: px(10),
              }}
              className="font-light"
            >
              Поиск
            </p>
          </div>
          <div
            style={{
              gap: px(10),
            }}
            className="flex flex-col"
          >
            {/* <StyledInput
              placeholder={profileId ? 'Номер карты' : 'Номер телефона'}
              onChange={e => {
                if (profileId) {
                  setSearchNumberCardValue(e.target.value);
                } else {
                  setSearchPhoneNumberValue(e.target.value);
                  setSearchProfileIdValue('');
                }
              }}
              value={profileId ? searchNumberCardValue : searchPhoneNumberValue}
            /> */}
            {profileId ? (
              <StyledInput
                placeholder="Номер карты"
                onChange={e => setSearchNumberCardValue(e.target.value.replaceAll(/\D/g, ''))}
                value={searchNumberCardValue}
              />
            ) : (
              <PhoneInput
                setPhone={setSearchPhoneNumberValue}
                handleChangePhone={event => {
                  setSearchPhoneNumberValue(event.target.value);
                  setSearchProfileIdValue('');
                }}
                phone={searchPhoneNumberValue}
              />
            )}

            <StyledInput
              style={{
                border: '1px solid black',
                borderColor: 'rgb(0, 0, 0, 0.3)',
              }}
              disabled={profileId}
              textOpacity={profileId ? '#000000' : '#ffffff'}
              placeholder={profileId || 'ID кабинета'}
              onChange={e => {
                inputHandler(e);
              }}
              value={
                searchProfileIdValue || profileId
                  ? `ID: ${profileId ?? searchProfileIdValue}`
                  : profileId ?? searchProfileIdValue
              }
              error={!isValid}
            />

            {/* <StyledInput
              numberType
              onChange={e => changeHandler(e)}
              value={value}
              placeholder="Введите ID кабинета ..."
              textOpacity={50}
              placeholderOpacity={50}
              isSettingsProfilePage
              error={!isValid}
            /> */}
          </div>
          <p
            style={{
              fontSize: px(15),
              lineHeight: px(20),
              paddingTop: px(10),
            }}
            className="font-normal "
          >
            {profileId
              ? 'Поиск Клубной карты по номеру карты'
              : 'Поиск Клубной карты по номеру телефона или ID кабинета владельца'}
          </p>

          {buttonTitle && (
            <Button
              className="w-full border-[1px] border-solid border-[#dddddd]"
              marginTop={43}
              height={60}
              borderRadius={0}
              onClick={() => {
                if (profileId) {
                  onClickButtonGetCardHolder();
                } else {
                  onClickButtonGetProfileCardHolders();
                }
              }}
            >
              Найти
            </Button>
          )}
        </div>
        {showAlert && (
          <CustomAlert
            onClickButtonSubmit={() => {
              setShowAlert(false);
            }}
            title="Введите номер карты"
            single
            buttonRightText="Ок"
          />
        )}
        {notFoundAlert && (
          <CustomAlert
            onClickButtonSubmit={() => {
              setNotFoundAlert(false);
            }}
            title="Поиск не дал результатов"
            single
            buttonRightText="Ок"
          />
        )}
        {showCardTypeView && (
          <ClubCardViewModal
            showCardTypeView={showCardTypeView}
            setShowCardTypeView={setShowCardTypeView}
            data={receivedСardHolder}
          />
        )}
      </Modal>
      {showProfileClubCardsView && (
        <ProfileClubCardsViewModal
          showProfileClubCardsView={showProfileClubCardsView}
          setShowProfileClubCardsView={setShowProfileClubCardsView}
          data={receivedProfileId}
        />
      )}
    </>
  );
};

export default SearchCardModal;
