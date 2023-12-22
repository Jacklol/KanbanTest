import React, { useState } from 'react';
import { px } from '../constants/Px';
import InputMask from 'react-input-mask';

export const StyledInput = ({
  isBigMarginBottom,
  title,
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
  cursorPointer,
}) => {
  const [isFocus, setIsFocus] = useState(false);

  const onFocus = () => setIsFocus(true);
  const onBlur = () => setIsFocus(false);

  return (
    <div
      className={` border-solid  border-black border-opacity-30 flex flex-column min-w-full ${
        isFocus ? 'border-[1px]' : value && !isBorder ? 'border-0' : 'border-[1px]'
      }`}
      style={{
        height: `${px(60)}`,
        padding: isSettingsProfilePage
          ? `${px(17)} ${px(18)} ${px(17)} ${px(18)} `
          : `${px(4)} ${px(18)} ${px(4)} ${px(18)} `,
        marginBottom: isBigMarginBottom ? px(23) : isMarginBottom ? px(10) : null,
      }}
      onClick={navigate}
    >
      {!isSettingsProfilePage && (
        <p
          className={`text-black font-normal  ${
            textOpacity ? `opacity-${textOpacity}` : 'opacity-30'
          }`}
          style={{
            lineHeight: `${px(26)}`,
            fontSize: `${px(20)}`,
            marginRight: bigTitle && px(-18),
          }}
        >
          {title}
        </p>
      )}
      {phoneInput ? (
        <InputMask
          mask={value[1] === '7' ? '+7 (999) 999-99-99' : '+375 (99) 999-99-99'}
          className={`focus:outline-0 font-normal  ${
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
      ) : (
        <input
          value={value}
          onChange={(e) => onChange(e, title)}
          style={{
            lineHeight: `${px(26)}`,
            fontSize: `${px(20)}`,
            height: `${px(26)}`,
          }}
          className={`${cursorPointer && 'cursor-pointer'}  focus:outline-0 font-normal  ${
            placeholderOpacity ? `placeholder:opacity-50` : 'placeholder:opacity-30'
          } placeholder:text-black  min-w-full`}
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
