import React from 'react';

import qrCode from '../assets/images/qr-code.png';
import { addLeadingZeros } from '../constants/Function';
import { px } from '../constants/Px';
import { SettingProfileBlackArrowSquare } from './setting-profile-black-arrow-square';

export const AddLoyalCard = ({ cardDiscount, name, validity, cardId }) => (
  <div
    className="shadow-md"
    style={{
      height: px(360),
      margin: `${px(16)} ${px(0)} ${px(6)} ${px(0)}`,
      borderRadius: px(10),
    }}
  >
    <div
      className=" flex-column flex border-[1px] border-solid border-[#707070]  "
      style={{
        padding: `${px(0)} ${px(20)} ${px(10)} ${px(20)}`,
        borderRadius: px(10),
      }}
    >
      <div
        className="flex self-end font-normal text-[#fa0202]"
        style={{
          fontSize: px(32),
          lineHeight: px(43),
          marginRight: px(-8),
          paddingBottom: px(44),
        }}
      >
        {cardDiscount}
      </div>

      <div
        className="flex flex-row items-center justify-between"
        style={{
          height: px(28),
          paddingLeft: px(15),
          paddingRight: px(15),
        }}
      >
        <div
          className=" flex items-center justify-center rounded-[50%] border-[1px] border-solid border-black border-opacity-30 text-lg font-[100]"
          style={{
            height: px(31),
            width: px(31),
            fontSize: px(40),
            lineHeight: px(48),
          }}
        >
          +
        </div>
        <div>
          <SettingProfileBlackArrowSquare noSearch />
        </div>

        <div
          className=" flex items-center justify-center rounded-[50%] border-[1px] border-solid border-black border-opacity-30 text-lg font-[100]"
          style={{
            height: px(31),
            width: px(31),
            fontSize: px(40),
            lineHeight: px(48),
          }}
        >
          -
        </div>
      </div>

      <div
        style={{
          paddingTop: px(19),
        }}
        className="flex flex-row items-start justify-between"
      >
        <div
          className="flex-column flex w-full"
          style={{
            gap: px(5),
          }}
        >
          <p
            className="font-light"
            style={{
              fontSize: px(20),
              lineHeight: px(26),
            }}
          >
            ИМЯ ВЛАДЕЛЬЦА
          </p>
          <div className="flex items-center justify-between">
            <p
              className="font-light"
              style={{
                fontSize: px(20),
                lineHeight: px(26),
              }}
            >
              {validity}
            </p>
            <p
              className="flex self-end font-light"
              style={{
                fontSize: px(20),
                lineHeight: px(26),
              }}
            >
              {name}
            </p>
          </div>
        </div>
      </div>
    </div>

    <div className="flex-column  flex items-center ">
      <div
        style={{
          marginTop: px(11),
        }}
      >
        <img src={qrCode} alt="qr-code" />
      </div>
      <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
        {cardId ? addLeadingZeros(cardId?.toString()) : '000000000000'}
      </p>
    </div>
  </div>
);

export default AddLoyalCard;
