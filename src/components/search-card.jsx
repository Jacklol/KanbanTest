import React, { useState } from 'react';
import { px } from '../constants/Px';
import Button from './button';
import DraggableModal from './draggable-modal';
import SettingProfileInfo from './setting-profile-info';
import { sortPlaceholder } from '../constants/Component';

export const SearchCard = ({
  show,
  setShow,

  title,
  buttonTitle,
}) => {
  const [inputRecomendation, setInputRecomendation] = useState({
    recommendedId:  '',
    recommendedId2:  '',
  });
  return (
    <DraggableModal
      show={show}
      onClose={() => {
        setShow(false);
      }}
    >
      {title && (
        <p
          style={{
            fontSize: px(20),
            lineHeight: px(26),
            marginTop: px(2),
            marginBottom: px(12),
          }}
          className='font-light text-center'
        >
          {title}
        </p>
      )}
      <hr className='opacity-30 text-[black]' />
      <div
        style={{
          padding: `${px(80)} ${px(15)} ${px(49)} ${px(15)}`,
        }}
      >
        <div
          style={{
            gap: px(10),
          }}
          className='flex flex-col '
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
          className='font-normal '
        >
          Поиск Клубной карты по номеру телефона или ID кабинета владельца
        </p>

        {buttonTitle && (
          <Button
            className='border-solid border-[#dddddd] border-[1px] w-full'
            marginTop={43}
            height={60}
            borderRadius={0}
            onClick={() => {
              setShow(false);
            }}
          >
            Применить
          </Button>
        )}
      </div>
    </DraggableModal>
  );
};

export default SearchCard;
