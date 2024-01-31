import React from 'react';
import QRCode from 'react-qr-code';
import { useNavigate } from 'react-router';

import { px } from '../constants/Px';
import { TypesIcon } from '../types/TypesIcon';
import { Icon } from './Icon';

export const LoyaltyCard = ({
  name,
  location,
  id,
  type,
  startDate,
  endDate,
  cardNumber,
  onChangeCardId,
  activeCardId,
}) => {
  const navigate = useNavigate();

  return (
    <div
      style={{
        height: px(210),
        padding: `${px(6)} ${px(0)} ${px(8)}   ${px(10)}`,
      }}
      className={`border-[1px] border-solid  ${
        activeCardId === cardNumber ? 'border-[#39CA1C]' : 'border-[#DDDDDD]'
      }`}
      onClick={() => onChangeCardId()}
      onKeyDown={() => onChangeCardId()}
    >
      <div
        style={{
          gap: px(10),
          paddingLeft: px(8),
        }}
        className="flex"
      >
        <Icon type={TypesIcon.CARD} viewBox="0 0 41 32.02" width={px(41)} height={px(32.02)} />
        <div>
          <p
            style={{
              fontSize: px(15),
              lineHeight: px(20),
            }}
            className="font-light"
          >
            {name}
          </p>
          <p
            style={{
              fontSize: px(15),
              lineHeight: px(20),
            }}
            className="font-light opacity-50 "
          >
            {location}
          </p>
          <p
            style={{
              fontSize: px(15),
              lineHeight: px(20),
            }}
            className="font-light opacity-50"
          >
            {`ID: ${id}`}
          </p>
        </div>
      </div>
      <div
        style={{
          gap: px(7),
        }}
        className="flex"
      >
        <div style={{ height: px(118), width: px(118), padding: px(5) }}>
          <QRCode
            size={256}
            style={{ height: 'auto', maxWidth: '100%', width: '100%' }}
            value="https://www.mcgc.ru/"
            viewBox="0 0 256 256"
          />
          <p
            className="text-center font-normal"
            style={{
              fontSize: px(15),
              lineHeight: px(20),
            }}
          >
            {cardNumber}
          </p>
        </div>
        <div
          style={{
            gap: px(10),
            marginTop: px(10),
          }}
          className="flex flex-col"
        >
          <p
            style={{
              fontSize: px(15),
              lineHeight: px(20),
            }}
            className="font-light"
          >
            Срок действия
          </p>
          <div>
            <p
              style={{
                fontSize: px(15),
                lineHeight: px(20),
              }}
              className="font-light opacity-50"
            >
              {startDate}
            </p>
            <p
              style={{
                fontSize: px(15),
                lineHeight: px(20),
              }}
              className="font-light opacity-50"
            >
              {endDate}
            </p>
          </div>
          <p
            style={{
              fontSize: px(20),
              lineHeight: px(26),
            }}
            className="font-normal"
          >
            {type}
          </p>
        </div>
      </div>
    </div>
  );
};
