/* eslint-disable camelcase */
import React from 'react';

import { Button } from '../../../../../components';
import { px } from '../../../../utils';
import mockImage from '../../mock/lv0B4l.svg?react';

export const SubscriptionCard = props => {
  const { status, onClick, owned, image } = props;

  const color = owned ? '#39CA24' : '#0A84FE';
  const statusTitle = owned ? 'Активная' : 'Подключить';

  return (
    <div
      style={{
        borderRadius: px(15),
        paddingBottom: px(15),
      }}
      className="justify-center rounded-lg border border-black"
    >
      <img className="w-full" src={image} alt="Sunset in the mountains" />
      <div
        style={{
          padding: px(15),
          marginTop: px(10),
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
      <Button
        onClick={onClick}
        height={38}
        borderRadius={20}
        marginTop={12}
        bgColor={color}
        color="#ffffff"
        style={{ marginLeft: px(15) }}
      >
        {statusTitle}
      </Button>
    </div>
  );
};

export default SubscriptionCard;
