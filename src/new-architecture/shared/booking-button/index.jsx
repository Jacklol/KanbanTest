import { COLORS } from '@colors';
import { TypesIcon } from '@types/TypesIcon';
import { px } from '@utils';
import React from 'react';

import { useOnPressAnimation } from '@/new-architecture/hooks';
import { Icon } from '@/new-architecture/shared/icon';

const BookingButton = ({ children, onClick, disabled }) => {
  const { isPressedIn, handlePointerUp, handlePointerDown, handlePointerOut } = useOnPressAnimation(
    { disabled },
  );

  return (
    <button
      type="button"
      className="flex items-center overflow-hidden font-normal"
      style={{
        height: px(50),
        fontSize: px(20),
        color: COLORS.blueVivid,
        backgroundColor: COLORS.white,
        border: `1px solid ${COLORS.blueVivid}`,
        borderRadius: px(100),
        opacity: isPressedIn ? 0.7 : disabled ? 0.3 : 1,
        cursor: disabled ? 'default' : 'pointer',
        transition: 'opacity 0.2s ease-in-out',
        userSelect: 'none',
      }}
      onClick={onClick}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerOut={handlePointerOut}
      disabled={disabled === true}
    >
      <span
        className="flex h-full items-center"
        style={{ paddingRight: px(9), paddingLeft: px(13), backgroundColor: COLORS.blueVivid }}
      >
        <Icon type={TypesIcon.CHAIR} width={px(24.1)} height={px(26.8)} viewBox="0 0 24.1 26.8" />
      </span>
      <span style={{ paddingRight: px(10), paddingLeft: px(10) }}>{children}</span>
    </button>
  );
};

export default BookingButton;
