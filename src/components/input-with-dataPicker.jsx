import React from 'react';
import { px } from '../constants/Px';

export const InputWithDataPicker = ({
  openPicker,
  timePhone,
  endTimePhone,
  id,
  validationTimeData,
}) => {
  return (
    <div className='flex flex-row ' style={{ marginRight: px(-8), gap: px(3) }}>
      <p
        onClick={() => {
          openPicker(id, 'start');
        }}
        className='text-[#0A84FE] font-normal'
        style={{ fontSize: px(20), lineHeight: px(25) }}
      >
        {timePhone.hour !== 'Время.' ? `${timePhone.hour}` + '-' : timePhone.hour}
      </p>
      <p
        onClick={() => {
          openPicker(id, 'end');
        }}
        className='text-[#0A84FE] font-normal'
        style={{ fontSize: px(20), lineHeight: px(25) }}
      >
        {endTimePhone.hour}
      </p>
    </div>
  );
};

export default InputWithDataPicker;
