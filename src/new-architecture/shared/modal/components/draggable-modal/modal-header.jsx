import React, { useContext } from 'react';

import { StateContext } from '../../../../../components/state-provider';
import { px } from '../../../../utils'; // TODO: alias

export const ModalHeader = ({ title, isLine, onPointerDown }) => {
  const { dragControls } = useContext(StateContext);
  return (
    <div
      style={{
        paddingTop: px(2),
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
        {title || 'Пруд бобровый'}
      </p>
      {isLine && <hr className="w-full text-[#000] opacity-30" />}
    </div>
  );
};

export default ModalHeader;
