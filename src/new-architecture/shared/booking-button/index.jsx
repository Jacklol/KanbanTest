import { TypesIcon } from '@types/TypesIcon';
import { px } from '@utils';
import React from 'react';

import { useOnPressAnimation } from '@/new-architecture/hooks';
import { Icon } from '@/new-architecture/shared/icon';

const BookingButton = ({ children, onClick, disabled }) => {
  const { isPressedIn, handlePointerIn, handlePointerOut } = useOnPressAnimation({ disabled });

  return (
    <button
      type="button"
      className="flex cursor-pointer items-center overflow-hidden border-[1px] border-[#0A84FE] bg-white font-normal text-[#0A84FE]"
      style={{
        height: px(50),
        fontSize: px(20),
        borderRadius: px(100),
        opacity: isPressedIn ? 0.7 : disabled ? 0.3 : 1,
        cursor: disabled && 'default',
        transition: 'opacity 0.2s ease-in-out',
        userSelect: 'none',
      }}
      onClick={onClick}
      onPointerDown={handlePointerIn}
      onPointerUp={handlePointerOut}
      disabled={disabled === true}
    >
      <span
        className="flex h-full items-center bg-[#0A84FE]"
        style={{ paddingRight: px(9), paddingLeft: px(13) }}
      >
        <Icon type={TypesIcon.CHAIR} width={px(24.1)} height={px(26.8)} viewBox="0 0 24.1 26.8" />
      </span>
      <span style={{ paddingRight: px(10), paddingLeft: px(10) }}>{children}</span>
    </button>
  );
};

export default BookingButton;
