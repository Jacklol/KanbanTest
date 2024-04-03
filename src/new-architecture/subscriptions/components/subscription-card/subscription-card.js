import React from 'react';

import { px } from '../../../utils';
import mockImage from '../../mock/lv0B4l.svg';

export const SubscriptionCard = props => {
  const { isActive, status } = props;

  const color = isActive ? '#39CA24' : '#0A84FE';
  const statusTitle = isActive ? 'Активная' : 'Подключить';

  return (
    <div
      style={{
        borderRadius: px(15),
        paddingBottom: px(15),
      }}
      className="justify-center rounded-lg border border-black"
    >
      <img className="w-full" src={mockImage} alt="Sunset in the mountains" />
      <div
        style={{
          padding: px(15),
        }}
        className="flex items-center justify-between"
      >
        <div style={{ fontSize: px(15) }}>Статус подписки</div>
        <div
          style={{
            fontSize: px(20),
          }}
          className="text-[#F70303]"
        >
          {status}
        </div>
      </div>
      <div
        style={{
          marginLeft: px(15),
          backgroundColor: color,
          fontSize: px(20),
          borderRadius: px(50),
          width: px(150),
          height: px(38),
        }}
        className="box-content flex items-center justify-center align-middle text-white"
      >
        {statusTitle}
      </div>
    </div>
  );
};

export default SubscriptionCard;
