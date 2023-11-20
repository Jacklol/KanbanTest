import React, { useState } from 'react';
import { Main } from '../../components';
import { px } from '../../constants/Px';
import { appealsPage } from '../../constants/Component';
import { Icon } from '../../components/Icon';
import { TypesIcon } from '../../types/TypesIcon';

export const TranslationOfficePage = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState();

  function select(e) {
    appealsPage.map((elem) => {
      if (e === elem?.id) setSelectedOption(elem?.title);
    });
    setIsOpen(false);
  }
  function mainSelect() {
    if (isOpen) {
      setSelectedOption(appealsPage[0]?.title);
    }
    setIsOpen(!isOpen);
  }

  return (
    <Main>
      <p
        style={{
          fontSize: px(32),
          lineHeight: px(32),
          width: px(136),
        }}
       >
        Перевод кабинета
      </p>
      <p p
        style={{
          fontSize: px(15),
          lineHeight: px(20),
    
        }}
        className='font-normal'
        >
      Смена управляющего вашего кабинета с сохранением данных:
      </p>
      <div
        style={{
          paddingTop: px(16),
        }}
      >
        <div
          className='  flex flex-row justify-between items-center border-solid border-[1px] border-black border-opacity-30'
          onClick={mainSelect}
          style={{
            height: isOpen ? px(65) : px(60),
            paddingLeft: px(18),
            paddingRight: px(18),
          }}
        >
          <p
            className='font-normal'
            style={{
              fontSize: px(20),
              lineHeight: px(26),
            }}
          >
            {'Выбрать кабинет'}
          </p>
          {!isOpen && (
            <Icon
              width={px(8)}
              height={px(6)}
              viewBox='0 0 8 6'
              type={TypesIcon.ARROWDOWN}
            />
          )}
        </div>
      </div>
    </Main>
  );
};
