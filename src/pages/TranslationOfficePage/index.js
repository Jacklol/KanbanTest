import React, { useState } from 'react';
import { Main } from '../../components';
import { px } from '../../constants/Px';
import { appealsPage } from '../../constants/Component';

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
            <svg
              xmlns='http://www.w3.org/2000/svg'
              width='8'
              height='6'
              viewBox='0 0 8 6'
              className={`arrow-down`}
            >
              <g id='down-arrow' transform='translate(-2.247 -55.333)'>
                <g id='Сгруппировать_37' transform='translate(2.247 55.333)'>
                  <path id='Контур_29' d='M0,53.333l4,6,4-6Z' transform='translate(0 -53.333)' />
                </g>
              </g>
            </svg>
          )}
        </div>
      </div>
    </Main>
  );
};
