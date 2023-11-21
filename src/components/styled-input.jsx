import React, { useState } from 'react';
import { px } from '../constants/Px';
import { log } from '@craco/craco/dist/lib/logger';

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
}) => {
  const [isFocus, setIsFocus] = useState(false);

  const onFocus = () => setIsFocus(true);
  const onBlur = () => setIsFocus(false);

  return (
    <div
      className={`border-solid  border-black border-opacity-30 flex flex-column min-w-full ${
        isFocus || value ? 'border-0' : 'border-[1px]'
      }`}
      style={{
        height: `${px(60)}`,
        padding: isSettingsProfilePage
          ? `${px(17)} 0 ${px(17)} ${px(18)} `
          : `${px(4)} 0 ${px(4)} ${px(18)} `,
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
          }}
        >
          {title}
        </p>
      )}

      <input
        value={value}
        onChange={(e) => onChange(e, title)}
        style={{
          lineHeight: `${px(26)}`,
          fontSize: `${px(20)}`,
          height: `${px(26)}`,
        }}
        className={`focus:outline-0 font-normal placeholder:text-black ${
          placeholderOpacity
            ? `placeholder:opacity-${placeholderOpacity}`
            : 'placeholder:opacity-30'
        } min-w-full`}
        placeholder={placeholder}
        onFocus={onFocus}
        onBlur={onBlur}
        disabled={navigate || disabled ? true : false}
      />
    </div>
  );
};

export default StyledInput;
