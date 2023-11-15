import React, { useEffect, useState } from 'react';
import { px } from '../constants/Px';
import { TypesIcon } from '../types/TypesIcon';
import { Icon } from './Icon';
import InputMask from 'react-input-mask';

export const PhoneInput = ({ handleChangePhone, phone, setPhone, error, disabled }) => {
  const [country, setCountry] = useState({
    name: 'Россия',
    code: 'ru',
    phoneCode: '+7',
    svg: TypesIcon.FLAGRUSSIAN,
  });
  const [isSelectOpen, setIsSelectOpen] = useState(false);
  const [isFocus, setIsFocus] = useState(false);

  const countryData = [
    { id: 1, name: 'Россия', phoneCode: '+7', svg: TypesIcon.FLAGRUSSIAN },
    { id: 2, name: 'Беларусь', phoneCode: '+375', svg: TypesIcon.FLAGBELARUS },
    { id: 3, name: 'Казахстан', phoneCode: '+7', svg: TypesIcon.KAZAKHSTAN },
  ];

  function setSelectedCountry(item) {
    setCountry(item);
    setPhone(item.phoneCode);
    setIsSelectOpen(false);
  }

  useEffect(() => {
    setPhone(country.phoneCode);
  }, []);

  return (
    <>
      <div
        className={`w-full   relative box-content ${
          isSelectOpen
            ? 'border-none'
            : error
            ? 'border-[2px] rounded border-solid border-[red]'
            : isFocus
            ? 'border-[2px] rounded border-solid border-black'
            : 'border-[1px] border-solid border-[#DDDDDD]'
        }`}
        style={{
          height: px(60),
          marginBottom: isSelectOpen ? px(0) : px(10),
        }}
      >
        <div
          className={`absolute   flex flex-row justify-between items-center top-0 left-0 w-full `}
        >
          <div
            className=' flex flex-row items-center'
            style={{
              paddingLeft: px(10),
              columnGap: px(10),
              paddingRight: px(10),
            }}
            onClick={() => setIsSelectOpen(!isSelectOpen)}
          >
            <Icon type={country.svg} viewBox='0 0 22 14.667' width={px(30)} height={px(24)} />
            <svg
              xmlns='http://www.w3.org/2000/svg'
              width={px(8)}
              height={px(5.17)}
              viewBox='0 0 8 6'
              className={`arrow-down`}
            >
              <g id='down-arrow' transform='translate(-2.247 -55.333)'>
                <g id='Сгруппировать_37' transform='translate(2.247 55.333)'>
                  <path id='Контур_29' d='M0,53.333l4,6,4-6Z' transform='translate(0 -53.333)' />
                </g>
              </g>
            </svg>
          </div>
          <InputMask
            mask={country.phoneCode === '+7' ? '+7 (999) 999-99-99' : '+375 (99) 999-99-99'}
            className='w-[90%] outline-none font-normal  '
            style={{
              fontSize: px(22),
              lineHeight: px(29),
              height: px(60),
            }}
            disabled={disabled}
            onChange={(e) => handleChangePhone(e)}
            value={phone}
            onFocus={() => setIsFocus(true)}
            onBlur={() => setIsFocus(false)}
          />
        </div>
      </div>
      {isSelectOpen && (
        <div className='relative bg-[green]  z-[1000] h-[0px]'>
          <div
            className=' flex flex-column  overflow-y-scroll absolute w-full '
            style={{
              height: px(210),
            }}
          >
            {countryData.map((item) => (
              <div
              key={item?.id}
                className=' bg-white  border-b-[2px] border-solid border-black border-opacity-30 shrink-0 flex  justify-between'
                onClick={() => setSelectedCountry(item)}
                style={{
                  height: px(70),
                  paddingTop: px(19),
                  paddingBottom: px(25),
                }}
              >
                <p
                  className={`${country.name == item.name ? 'font-bold' : 'font-normal'}`}
                  style={{
                    fontSize: px(20),
                    lineHeight: px(26),
                  }}
                >
                  {item.name}
                </p>
                <div
                  className='flex flex-row'
                  style={{
                    columnGap: px(10),
                  }}
                >
                  <p
                    style={{
                      fontSize: px(20),
                      lineHeight: px(26),
                    }}
                  >
                    {item.phoneCode}
                  </p>
                  <Icon
                    type={item.svg}
                    viewBox='0 0 22 14.667'
                    width={px(30)}
                    height={px(24)}
                    onClick={() => setIsSelectOpen(!isSelectOpen)}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
};

export default PhoneInput;
