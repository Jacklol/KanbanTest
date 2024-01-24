import React, { useState } from 'react';

import { sortPlaceholder } from '../constants/Component';
import { px } from '../constants/Px';
import { Button } from './button';
import { CustomAlert } from './custom-alert';
import { Modal } from './portals';
import { SettingProfileInfo } from './setting-profile-info';

export const SearchCard = ({ isOpen, onClose, title, buttonTitle }) => {
  const [showAlert, setShowAlert] = useState(false);
  const [inputRecomendation, setInputRecomendation] = useState({
    recommendedId: '',
    recommendedId2: '',
  });

  const onOpenAlert = () => {
    setShowAlert(true);
  };

  const onCloseAlert = () => {
    setShowAlert(false);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      {title && (
        <p
          style={{
            fontSize: px(20),
            lineHeight: px(26),
            marginTop: px(2),
            marginBottom: px(12),
          }}
          className="text-center font-light"
        >
          {title}
        </p>
      )}
      <hr className="text-[black] opacity-30" />
      <div
        style={{
          padding: `${px(80)} ${px(15)} ${px(49)} ${px(15)}`,
        }}
      >
        <div
          style={{
            gap: px(10),
          }}
          className="flex flex-col "
        >
          <SettingProfileInfo
            isSettingsProfilePage
            setValues={setInputRecomendation}
            placeholders={sortPlaceholder}
            valuesObj={inputRecomendation}
            values={inputRecomendation}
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
          Поиск Клубной карты по номеру телефона или ID кабинета владельца
        </p>

        {buttonTitle && (
          <Button
            className="w-full border-[1px] border-solid border-[#dddddd]"
            marginTop={43}
            height={60}
            borderRadius={0}
            onClick={onClose}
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
