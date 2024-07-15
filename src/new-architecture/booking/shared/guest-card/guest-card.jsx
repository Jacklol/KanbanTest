/* eslint-disable react/jsx-no-useless-fragment */
import React, { useMemo } from 'react';

import { TypesIcon } from '../../../../types/TypesIcon';
import { Icon } from '../../../shared';
import { px } from '../../../utils';
import image from '@assets/images/jonnyDeph.jpg';

const ReservationStatusType = {
  PENDING: 'PENDING',
  CANCELLED: 'CANCELLED',
  REJECTED: 'REJECTED',
  CONFIRMED: 'CONFIRMED',
};

export const GuestCard = props => (
  <div
    className="flex flex-col items-center"
    style={{
      width: px(140),
      height: px(388),
      paddingTop: px(20),
      borderColor: '#444444',
      borderWidth: px(1),
      borderRadius: px(15),
    }}
  >
    <>
      <div style={{ marginBottom: px(40) }}>
        <div>
          <div
            style={{
              transform: `rotateZ(${0}deg)`,
              transformOrigin: '50% 50%',
              width: px(32),
              height: px(38.5),
            }}
          >
            <div className="relative">
              <div
                style={{
                  transform: `scaleX(0.95)`,
                  transformOrigin: '50% 50%',
                }}
                className="absolute"
              >
                <div
                  style={{
                    borderRadius: '50% 50% 50% 0',
                    transformOrigin: '50% 50%',
                    transform: `rotateZ(-45deg)`,
                    width: px(32),
                    height: px(32),
                    background: '#0A84FE',
                  }}
                />
              </div>
              <div
                className="absolute w-full rounded-full"
                style={{
                  height: px(32),
                  padding: px(1.5),
                  background: '#0A84FE',
                }}
              >
                <div
                  className="isolate flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-black"
                  style={{
                    transform: `rotateZ(${0}deg)`,
                    background: 'white',
                  }}
                >
                  {image ? (
                    <img className="h-full w-full" src={image} alt="pin" />
                  ) : text ? (
                    <span
                      style={{
                        fontSize: px(15),
                        fontWeight: 400,
                      }}
                    >
                      {text}
                    </span>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <p
        style={{
          marginBottom: px(19),
          fontSize: px(15),
          lineHeight: px(20),
          fontWeight: 400,
          color: '#0A84FE',
        }}
      >
        КАРТА ГОСТЯ
      </p>
      <p
        style={{
          marginBottom: px(10),
          fontSize: px(10),
          lineHeight: px(14),
          color: '#FFFFFF',
          opacity: 0.5,
        }}
      >
        ОЦЕНКА
      </p>
      <div style={{ marginBottom: px(30) }}>
        <Icon
          viewBox="0 0 37.423 40.211"
          width={px(36.35)}
          height={px(39.11)}
          type={TypesIcon.FINGER}
        />
      </div>
      <p
        style={{
          marginBottom: px(10),
          fontSize: px(10),
          lineHeight: px(14),
          color: '#FFFFFF',
          opacity: 0.5,
        }}
      >
        ГАРАНТИИ
      </p>
      <div className="flex" style={{ gap: px(5) }}>
        <div
          style={{ width: px(15), height: px(4), backgroundColor: '#0A84FE', border: '#0A84FE' }}
        />
        <div
          style={{ width: px(15), height: px(4), backgroundColor: '#0A84FE', border: '#0A84FE' }}
        />
        <div
          style={{ width: px(15), height: px(4), backgroundColor: '#0A84FE', border: '#0A84FE' }}
        />
        <div
          style={{ width: px(15), height: px(4), backgroundColor: '#0A84FE', border: '#0A84FE' }}
        />
        <div
          style={{ width: px(15), height: px(4), backgroundColor: '#0A84FE', border: '#0A84FE' }}
        />
        <div
          style={{ width: px(15), height: px(4), backgroundColor: '#0A84FE', border: '#0A84FE' }}
        />
      </div>
      <p style={{ marginBottom: px(23), fontSize: px(10), lineHeight: px(14) }}>
        ВОЗВРАТ ПОДТВЕРЖДЕН
      </p>
      <div>
        <Icon
          viewBox="0 0 32.988 41.772"
          width={px(19.59)}
          height={px(24.81)}
          type={TypesIcon.CONFIRMGREEN}
        />
      </div>
    </>
  </div>
);

export default GuestCard;
