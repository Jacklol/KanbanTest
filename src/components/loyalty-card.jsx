import { px } from '@constants/Px';
import { TypesIcon } from '@types/TypesIcon';
import React from 'react';
import QRCode from 'react-qr-code';

import { Icon } from './Icon';

export const LoyaltyCard = ({
  data: {
    location,
    profileId,
    profileName,
    profileLogo,
    createdAt,
    openUntill,
    cardNumber,
    cardName,
    activeDate,
  },
  onChangeCardId,
}) => {
  console.log('loc', {
    location,
    profileId,
    profileName,
    profileLogo,
    createdAt,
    openUntill,
    cardNumber,
    cardName,
    activeDate,
  });

  return (
    <div
      style={{
        height: px(210),
        padding: `${px(6)} ${px(10)} ${px(8)} ${px(10)}`,
      }}
      className="border-[1px] border-solid border-[#DDDDDD] hover:border-[#0A84FE]"
      onClick={() => onChangeCardId()}
      onKeyDown={() => onChangeCardId()}
    >
      <div
        style={{
          gap: px(10),
          paddingLeft: px(8),
          paddingRight: px(8),
        }}
        className="flex w-full"
      >
        <div
          className="relative"
          style={{ width: px(41), height: px(32), overflow: 'hidden', flexShrink: 0 }}
        >
          <div className="absolute z-[2] overflow-hidden" style={{ top: px(0), left: px(0) }}>
            <Icon type={TypesIcon.CARD} viewBox="0 0 41 33.02" width={px(41)} height={px(33)} />
            {!profileLogo && (
              <p
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '40%',
                  width: px(20),
                  height: px(20),
                  fontSize: px(15),
                  lineHeight: px(20),
                  transform: 'translate(-50%, -50%)',
                  textAlign: 'center',
                }}
              >
                {profileName?.charAt(0)?.toUpperCase()}
              </p>
            )}
          </div>
          {profileLogo && (
            <img
              src={`${import.meta.env.VITE_REACT_APP_STATIC_URL}${profileLogo}`}
              className="absolute z-[1]"
              style={{
                top: px(1.5),
                left: px(1),
                width: px(30),
                height: px(30),
                borderRadius: '100%',
              }}
              alt="imglogo"
            />
          )}
        </div>
        <div>
          <p
            style={{
              textTransform: 'uppercase',
              width: px(203),
              height: px(20),
              fontSize: px(15),
              lineHeight: px(20),
            }}
            className="... w-full truncate font-light"
          >
            {profileName}
          </p>
          <p
            style={{
              opacity: 0.5,
              width: px(203),
              height: px(20),
              fontSize: px(15),
              lineHeight: px(20),
            }}
            className="... w-full truncate font-light"
          >
            {location}
          </p>
          <p
            style={{
              fontSize: px(15),
              lineHeight: px(20),
              opacity: 0.5,
            }}
            className="font-light"
          >
            {`ID: ${profileId}`}
          </p>
        </div>
      </div>
      <div
        style={{
          gap: px(7),
        }}
        className="flex"
      >
        <div style={{ width: px(118), height: px(118), padding: px(5) }}>
          <QRCode
            size={256}
            style={{ height: 'auto', maxWidth: '100%', width: '100%' }}
            value="https://booking.fishing/"
            viewBox="0 0 256 256"
          />
          <p
            className="text-center font-normal"
            style={{
              paddingTop: px(4),
              fontSize: px(15),
              lineHeight: px(20),
            }}
          >
            {cardNumber}
          </p>
        </div>
        <div
          style={{
            paddingTop: px(9),
            paddingBottom: px(2),
          }}
          className="flex flex-col justify-between"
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
          <div
            className="font-light"
            style={{ opacity: 0.5, fontSize: px(15), lineHeight: px(20) }}
          >
            {activeDate === 'Бессрочно' ? (
              activeDate
            ) : (
              <>
                <p
                  style={{
                    fontSize: px(15),
                    lineHeight: px(20),
                  }}
                  className="font-light"
                >
                  {createdAt}
                </p>
                <p
                  style={{
                    fontSize: px(15),
                    lineHeight: px(20),
                  }}
                  className="font-light"
                >
                  {openUntill}
                </p>
              </>
            )}
          </div>
          <p
            style={{
              fontSize: px(20),
              lineHeight: px(20),
            }}
            className="font-normal"
          >
            {cardName}
          </p>
        </div>
      </div>
    </div>
  );
};
