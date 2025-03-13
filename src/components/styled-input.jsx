/* eslint-disable sonarjs/no-duplicate-string */
import React, { useState } from 'react';
import InputMask from 'react-input-mask';

import { TypesIcon } from '@/types/TypesIcon';

import { regexEmail } from '../constants/Component';
import { px } from '../constants/Px';
import { Icon } from './Icon';
import { InputWithDataPicker } from './input-with-dataPicker';

export const StyledInput = ({
  className,
  isBigMarginBottom,
  title,
  error,
  numberType,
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
  maxLength,
  titleColor,
  center,
  withoutPaddingLeft,
  readOnly,
  onFocus,
  onBlur,
  style,
}) => {
  const [isFocus, setIsFocus] = useState(false);
  const [isValidEmail, setIsValidEmail] = useState(true);

  const handleFocus = () => {
    setIsFocus(true);
    onFocus(true);
  };

  const handleBlur = () => {
    setIsFocus(false);
    onBlur(false);
  };

  const borderClass = error
    ? 'border-[2px] border-solid !border-[red]'
    : isValidEmail
      ? `border-solid border-black ${center ? 'border-opacity-10' : 'border-opacity-30'} ${
          isFocus || (!center && value && !isBorder) ? 'border-[1px]' : 'border-0'
        }`
      : 'border-[2px] border-solid border-[red]';

  const containerClass = `${options ? 'relative' : ''} flex-column flex min-w-full justify-center ${borderClass}`;

  const containerStyle = {
    borderRight: center ? 'none' : undefined,
    borderLeft: center ? 'none' : undefined,
    height: center ? px(43) : px(60),
    padding: isSettingsProfilePage
      ? `${px(17)} ${px(18)} ${px(17)} ${px(18)}`
      : `${px(4)} ${px(18)} ${px(4)} ${withoutPaddingLeft ? px(0) : px(18)}`,
    marginBottom: isBigMarginBottom ? px(23) : isMarginBottom ? px(10) : undefined,
    paddingBottom: center ? 0 : undefined,
    paddingTop: center ? 0 : undefined,
    ...style,
  };

  const textStyle = {
    lineHeight: px(26),
    fontSize: px(20),
    marginRight: bigTitle ? px(-18) : undefined,
    color: titleColor ? 'red' : undefined,
  };

  const commonInputStyle = {
    lineHeight: px(26),
    fontSize: px(20),
    height: px(26),
  };

  const commonInputClass = `font-normal outline-none focus:outline-none ${
    placeholderOpacity ? 'placeholder:opacity-50' : 'placeholder:opacity-30'
  } min-w-full placeholder:text-black ${cursorPointer || readOnly ? 'cursor-pointer' : ''}`;

  const handleInputChange = e => {
    onChange(e, title);
    if (letEmailValidation) {
      setIsValidEmail(regexEmail.test(e.target.value));
    }
  };

  const renderTitle = () => {
    if (!isSettingsProfilePage && !withDatePicker && title) {
      return (
        <p
          className={`font-normal text-[black] ${
            textOpacity ? `opacity-${textOpacity}` : 'opacity-30'
          } ${options ? 'absolute top-0' : ''}`}
          style={textStyle}
        >
          {title}
        </p>
      );
    }
    if (!isSettingsProfilePage && withDatePicker) {
      return (
        <div
          className="flex w-full flex-row items-center"
          style={{ gap: px(20), marginRight: bigTitle ? px(-18) : undefined }}
        >
          <p className="font-normal text-[black]" style={{ lineHeight: px(26), fontSize: px(20) }}>
            {title}
          </p>
          <InputWithDataPicker
            id={id}
            openPicker={openPicker}
            endTimePhone={endTimePhone}
            timePhone={timePhone}
          />
        </div>
      );
    }
    return null;
  };

  const renderInput = () => {
    if (phoneInput) {
      const mask =
        country === 'Беларусь'
          ? '+375 (99) 999-99-99'
          : country
            ? '+7 (999) 999-99-99'
            : value[1] === '7'
              ? '+7 (999) 999-99-99'
              : '+375 (99) 999-99-99';
      return (
        <InputMask
          mask={mask}
          className={`font-normal ${commonInputClass} disabled:text-black disabled:opacity-100`}
          style={commonInputStyle}
          disabled={!!(navigate || disabled)}
          placeholder={placeholder}
          onChange={e => onChange(e, title)}
          value={value}
          onFocus={handleFocus}
          onBlur={handleBlur}
        />
      );
    }
    if (options) {
      return (
        <div className="relative bottom-0 flex flex-row-reverse">
          <div className="absolute top-1/2">
            <Icon type={TypesIcon.DROPDOWN} width={px(12)} height={px(7)} viewBox="0 0 12 7" />
          </div>
          <select
            value={value}
            onChange={e => onChange(e, title)}
            style={{
              lineHeight: px(26),
              fontSize: px(20),
              height: px(50),
              paddingRight: px(28),
              paddingTop: px(26),
              opacity: value === 'Выбор из списка' || value === '' ? 0.5 : undefined,
              background: 'transparent',
              zIndex: 3,
            }}
            className="min-w-full appearance-none overflow-hidden text-ellipsis font-normal outline-none focus:outline-none"
            onFocus={handleFocus}
            onBlur={handleBlur}
            disabled={!!(navigate || disabled)}
          >
            <option value="" selected>
              Выбор из списка
            </option>
            {options.map(e => (
              <option className="text-[black]" value={e} key={e}>
                {e}
              </option>
            ))}
          </select>
        </div>
      );
    }
    if (numberType) {
      return (
        <input
          maxLength={maxLength}
          value={value ? value.toString().replaceAll(/\D/g, '') : value}
          onKeyDown={onKeyDown ? e => onKeyDown(e) : () => {}}
          onChange={handleInputChange}
          style={{
            lineHeight: center ? px(41) : px(26),
            fontSize: center ? px(32) : px(20),
            height: center ? px(43) : px(26),
            textAlign: center ? 'center' : undefined,
            ...style,
          }}
          className={`outline-none ${cursorPointer || readOnly ? 'cursor-pointer' : ''} font-normal !text-black focus:outline-none ${
            bluePlaceholder
              ? ''
              : placeholderOpacity
                ? 'placeholder:opacity-50'
                : 'placeholder:opacity-30'
          } ${bluePlaceholder ? 'placeholder:text-[#0A84FE]' : 'placeholder:text-black'} min-w-full`}
          placeholder={placeholder}
          onFocus={handleFocus}
          onBlur={handleBlur}
          disabled={!!(navigate || disabled)}
          readOnly={readOnly}
        />
      );
    }
    return (
      <input
        maxLength={maxLength}
        value={value}
        onKeyDown={onKeyDown ? e => onKeyDown(e) : () => {}}
        onChange={handleInputChange}
        style={commonInputStyle}
        className={`!text-black outline-none ${cursorPointer || readOnly ? 'cursor-pointer' : ''} font-normal focus:outline-none ${
          bluePlaceholder
            ? ''
            : placeholderOpacity
              ? 'placeholder:opacity-50'
              : 'placeholder:opacity-30'
        } ${bluePlaceholder ? 'placeholder:text-[#0A84FE]' : 'placeholder:text-black'} min-w-full`}
        placeholder={placeholder}
        onFocus={handleFocus}
        onBlur={handleBlur}
        disabled={!!(navigate || disabled)}
        readOnly={readOnly}
      />
    );
  };

  return (
    <div aria-hidden className={containerClass} style={containerStyle} onClick={navigate}>
      {renderTitle()}
      {renderInput()}
    </div>
  );
};

export default StyledInput;
