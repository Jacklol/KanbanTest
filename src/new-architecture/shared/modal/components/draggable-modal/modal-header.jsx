import { StateContext } from '@components/state-provider';
import { px } from '@utils';
import React, { useContext } from 'react';

export const ModalHeader = ({ title, isLine, onPointerDown, style }) => {
  const { dragControls } = useContext(StateContext);
  return (
    <div
      style={{
        paddingTop: px(2),
        ...style,
      }}
      className="flex flex-col justify-center"
      onPointerDown={onPointerDown}
    >
      <p
        style={{
          fontSize: px(20),
          lineHeight: px(26),
          paddingBottom: px(12),
        }}
        className="text-center font-light"
        onPointerDown={event => {
          dragControls.start(event);
        }}
      >
        {title || ''}
      </p>
      {isLine && <hr className="w-full text-[#000] opacity-30" />}
    </div>
  );
};

export default ModalHeader;
