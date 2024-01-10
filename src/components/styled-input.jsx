import React, { useState } from 'react';
import { px } from '../constants/Px';
import InputMask from 'react-input-mask';
import { regexEmail, timeDate } from '../constants/Component';
import InputWithDataPicker from './input-with-dataPicker';
import { type } from '@testing-library/user-event/dist/type';

export const StyledInput = ({
  isBigMarginBottom,
  title,
  number,
  value,
  onChange,
  placeholder,
  isMarginBottom,
  navigate,
  isSettingsProfilePage,
  textOpacity,
  placeholderOpacity,
  disabled,
  phoneInput,
  bigTitle,
  isBorder,
  bluePlaceholder,
  options,
  country,
  id,
  withDatePicker,
  openPicker,
  timePhone,
  endTimePhone,
  letEmailValidation,
  cursorPointer,
  onKeyDown,
                              maxlength,
  titleColor
}) => {
  const [isFocus, setIsFocus] = useState(false);
  const onFocus = () => setIsFocus(true);
  const onBlur = () => setIsFocus(false);
  const [isValidEmail, setIsValidEmail] = useState(true);
  return (
    <div
      className={` flex flex-column min-w-full ${
        !isValidEmail
          ? 'border-solid border-[2px] border-[red]'
          : `border-solid  border-black border-opacity-30 ${
              isFocus ? 'border-[1px]' : value && !isBorder ? 'border-0' : 'border-[1px]'
            }`
      }
       `}
      style={{
        height: `${px(60)}`,
        padding: isSettingsProfilePage
          ? `${px(17)} ${px(18)} ${px(17)} ${px(18)} `
          : `${px(4)} ${px(18)} ${px(4)} ${px(18)} `,
        marginBottom: isBigMarginBottom ? px(23) : isMarginBottom ? px(10) : null,
      }}
      onClick={navigate}
    >
      {!isSettingsProfilePage && !withDatePicker ? (
        <p
          className={`text-[black] font-normal  ${
            textOpacity ? `opacity-${textOpacity}` : 'opacity-30'
          }`}
          style={{
            lineHeight: `${px(26)}`,
            fontSize: `${px(20)}`,
            marginRight: bigTitle && px(-18),
            color: titleColor && 'red'
          }}
        >
          {title}
        </p>
      ) : (
        !isSettingsProfilePage &&
        withDatePicker && (
          <div
            className='flex flex-row w-full items-center'
            style={{ gap: px(20), marginRight: bigTitle && withDatePicker && px(-18) }}
          >
            <p
              className={`text-[black] font-normal`}
              style={{
                lineHeight: `${px(26)}`,
                fontSize: `${px(20)}`,
              }}
            >
              {title}
            </p>
            <InputWithDataPicker
              id={id}
              openPicker={openPicker}
              endTimePhone={endTimePhone}
              timePhone={timePhone}
            />
          </div>
        )
      )}

      {phoneInput ? (
        <InputMask
          mask={
          country ? (country !== 'Беларусь'?'+7 (999) 999-99-99' : '+375 (99) 999-99-99')
            :(value[1] === '7'? '+7 (999) 999-99-99' : '+375 (99) 999-99-99')
          }
          className={`focus:outline-none outline-none font-normal  ${
            placeholderOpacity ? `placeholder:opacity-50` : 'placeholder:opacity-30'
          } placeholder:text-black  min-w-full `}
          style={{
            lineHeight: `${px(26)}`,
            fontSize: `${px(20)}`,
            height: `${px(26)}`,
          }}
          disabled={navigate || disabled ? true : false}
          placeholder={placeholder}
          onChange={(e) => onChange(e, title)}
          value={value}
          onFocus={onFocus}
          onBlur={onBlur}
        />
      ) : options ? (
        <select
          value={value}
          onChange={(e) => onChange(e, title)}
          style={{
            lineHeight: `${px(26)}`,
            fontSize: `${px(20)}`,
            height: `${px(26)}`,
            marginLeft: px(-4),
            opacity: (value === 'Выбор из списка' || value === '') && 0.5,
          }}
          className={`focus:outline-none outline-none font-normal  min-w-full `}
          onFocus={onFocus}
          onBlur={onBlur}
          disabled={navigate || disabled ? true : false}
        >
          <option value={'Выбор из списка'} selected>
            Выбор из списка
          </option>
          {options?.map((e) => (
            <option className='text-[black] ' value={e}>
              {e}
            </option>
          ))}
        </select>
      ) : (
        <input
          maxlength={maxlength}
          value={value}
          onKeyDown={onKeyDown ? e => onKeyDown(e) : () => {}}
          onChange={
            letEmailValidation
              ? (e) => {
                  onChange(e, title);
                  setIsValidEmail(regexEmail.test(e.target.value));
                }
              : (e) => {
                  onChange(e, title);
                }
          }
          style={{
            lineHeight: `${px(26)}`,
            fontSize: `${px(20)}`,
            height: `${px(26)}`,
          }}
          className={`outline-none ${cursorPointer && 'cursor-pointer'} focus:outline-none font-normal  ${
            bluePlaceholder
              ? ''
              : placeholderOpacity
              ? `placeholder:opacity-50`
              : 'placeholder:opacity-30'
          }  ${
            bluePlaceholder ? 'placeholder:text-[#0A84FE]' : 'placeholder:text-black'
          } min-w-full `}
          placeholder={placeholder}
          onFocus={onFocus}
          onBlur={onBlur}
          disabled={navigate || disabled ? true : false}
        />
      )}
    </div>
  );
};

export default StyledInput;
