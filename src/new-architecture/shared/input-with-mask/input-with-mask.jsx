import React, { useLayoutEffect, useState } from 'react';
import InputMask from 'react-input-mask';

import { px } from '../../utils';

export const InputWithMask = ({
  title,
  value,
  onChange,
  setFormatedString,
  isSettingsProfilePage,
  bigTitle,
  isBorder,
  titleColor,
  mask,
  maskChar,
  style,
}) => {
  const [isFocus, setIsFocus] = useState(false);
  const [inputValue, setInputValue] = useState(value);

  useLayoutEffect(() => {
    setInputValue(value);
  }, [value]);

  const handleChangeInputValue = e => {
    const newVal = setFormatedString(e.target.value);
    setInputValue(newVal);
    if (onChange) onChange(newVal);
  };

  return (
    <div
      className={`flex-column flex min-w-full border-solid  border-black border-opacity-30 ${
        isFocus ? 'border-[1px]' : value && !isBorder ? 'border-[0px]' : 'border-[1px]'
      }`}
      style={{
        position: 'relative',
        height: `${px(60)}`,
        padding: isSettingsProfilePage
          ? `${px(17)} ${px(18)} ${px(17)} ${px(18)} `
          : `${px(4)} ${px(18)} ${px(4)} ${px(18)} `,
        ...style,
      }}
    >
      <span
        style={{
          position: 'absolute',
          fontSize: px(20),
          top: px(29.5),
          fontWeight: 400,
          lineHeight: px(26),
        }}
      >
        {inputValue?.replaceAll(maskChar, ' ')}
      </span>
      <p
        className="font-normal text-[black] opacity-50"
        style={{
          lineHeight: `${px(26)}`,
          fontSize: `${px(20)}`,
          marginRight: bigTitle && px(-18),
          color: titleColor && 'red',
        }}
      >
        {title}
      </p>
      <InputMask
        mask={mask}
        maskplaceholder={mask}
        alwaysShowMask
        maskChar={maskChar}
        className="w-[90%] font-normal outline-none disabled:bg-[transparent]"
        style={{
          fontSize: px(20),
          lineHeight: px(26),
          height: px(60),
          opacity: 0.5,
          zIndex: 10,
          background: 'transparent',
        }}
        onChange={e => handleChangeInputValue(e)}
        value={inputValue}
        onFocus={() => setIsFocus(true)}
        onBlur={() => setIsFocus(false)}
      />
    </div>
  );
};

export default InputWithMask;
