import React, { useState } from 'react';
import * as S from '../pages/LoginPage/styled';
import { px } from '../constants/Px';
import { TypesIcon } from '../types/TypesIcon';

export const PhoneInput = () => {
  const [country, setCountry] = useState({
    code: 'ru',
    phoneCode: '+7',
    svg: TypesIcon.FLAGRUSSIAN,
  });
  const [isSelectOpen, setIsSelectOpen] = useState(false);

  const countryData = [
    { id: 1, name: 'Россия', phoneCode: '+7', svg: TypesIcon.FLAGRUSSIAN },
    { id: 2, name: 'Беларусь', phoneCode: '+375', svg: TypesIcon.FLAGBELARUS },
  ];
  return (
    <>
      <div
        className='w-full  relative border-[1px] border-solid border-[#DDDDDD]   box-content'
        style={{
          height: px(60),
          fontSize: px(25),
          lineHeight: px(33),
          marginBottom: px(10),
        }}
      >
        <div
          className='absolute flex flex-row justify-between items-center top-0 left-0 w-full '
          style={{
            paddingLeft: px(18),
          }}
        >
          <Icon
            type={country.svg}
            viewBox='0 0 17 17'
            width={px(17)}
            height={px(17)}
            onClick={() => setIsSelectOpen(!isSelectOpen)}
          />

          <input
            className='w-[90%] border-l-[1px] border-solid border-l-[#DDDDDD]  '
            style={{
              fontSize: px(20),
              height: px(60),
              top: 0,
              right: 0,
              left: px(45),
            }}
            placeholder='Введите номер телефона...'
            onChange={handleChangePhone}
            value={phone}
            disabled={isSendPhone}
          />
        </div>

        {/*{isSendPhone && (*/}
        {/*  <S.StyledInput placeholder='Ввести код…' onChange={handleChangeCode} value={code} />*/}
        {/*)}*/}

      </div>
      <div className='relative h-[1px] w-full  '>
        <div
          className=' flex flex-column gap-2 w-full z-50 h-auto rounded-b-sm absolute top-0   bg-[white] '
          style={{
            boxShadow: `${px(1)} ${px(2)} ${px(10)} rgba(0,0,0,0.35)`,
            marginBottom: px(7),
          }}
        >
          {isSelectOpen &&
            countryData.map((item) => {
              return (
                <div
                  className=' '
                  onClick={() => setCountry(item)}
                  style={{
                    padding: `${px(7)} ${px(9)}`,
                  }}
                >
                  {item.name}
                </div>
              );
            })}
        </div>
      </div>

      {/*<PhoneInput*/}
      {/*  country={'us'}*/}
      {/*  value={'kjkjkj'}*/}
      {/*/>*/}
    </>
  );
};

export default PhoneInput;
