import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router';

import { findCard } from '../actions/card';
import { cardHolderFind } from '../actions/card-holder/thunks';
import { sortPlaceholder } from '../constants/Component';
import { px } from '../constants/Px';
import { TypesIcon } from '../types/TypesIcon';
import { Button } from './button';
import { CustomAlert } from './custom-alert';
import { Icon } from './Icon';
import { Modal } from './portals';
import { SettingProfileInfo } from './setting-profile-info';

export const SearchCard = ({ isOpen, onClose, buttonTitle, values, onChangeValues }) => {
  const dispatch = useDispatch();
  const [showAlert, setShowAlert] = useState(false);
  const navigate = useNavigate();

  const onOpenAlert = () => {
    setShowAlert(true);
  };

  const onCloseAlert = () => {
    setShowAlert(false);
  };

  const onCLickButtonSubmit = async () => {
    if (values?.cardId) {
      const { payload } = await dispatch(findCard({ cardId: values?.cardId }));
      if (payload?.data?.id) {
        navigate('/delete-card', { state: { cardId: values?.cardId } });
      } else {
        onOpenAlert();
      }
    } else {
      const { payload } = await dispatch(
        cardHolderFind({ profileId: values?.profileId, phone: '' }),
      );
      console.log('payload2222', payload);
    }
  };

  return (
    <Modal title="Клубные карты" isOpen={isOpen} onClose={onClose} isLine>
      <div
        style={{
          padding: `${px(0)} ${px(15)} ${px(49)} ${px(15)}`,
        }}
      >
        <div
          style={{
            paddingTop: px(19),
            paddingBottom: px(3),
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
          className="flex flex-col "
        >
          <SettingProfileInfo
            isSettingsProfilePage
            setValues={onChangeValues}
            placeholders={sortPlaceholder}
            valuesObj={values}
            values={values}
            isMarginBottom
          />
        </div>
        <p
          style={{
            fontSize: px(15),
            lineHeight: px(20),
            paddingTop: px(10),
          }}
          className="font-normal "
        >
          Поиск Клубной карты по номеру карты или ID кабинета владельца
        </p>

        {buttonTitle && (
          <Button
            className="w-full border-[1px] border-solid border-[#dddddd]"
            marginTop={43}
            height={60}
            borderRadius={0}
            onClick={onCLickButtonSubmit}
          >
            Применить
          </Button>
        )}
      </div>
      {showAlert && (
        <CustomAlert
          onClickButtonSubmit={onCloseAlert}
          title="Поиск не дал результатов"
          single
          buttonRightText="Ок"
        />
      )}
    </Modal>
  );
};

export default SearchCard;
