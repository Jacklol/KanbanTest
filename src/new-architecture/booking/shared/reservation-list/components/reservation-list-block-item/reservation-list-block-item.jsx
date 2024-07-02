import { format } from 'date-fns';
import { ru } from 'date-fns/locale';
import React from 'react';

import { px } from '../../../../../utils';

export const ReservationListBlockItem = ({ reservation, onClick }) => {
  const { startDate, endDate, avatar, name, sector } = reservation;

  return (
    <button
      type="button"
      className="flex flex-col justify-between active:!border-[#0A84FE]"
      style={{
        width: px(110),
        minWidth: px(110),
        height: px(207),
        border: `${px(1)} solid #444444`,
        borderRadius: px(12),
        padding: `${px(16)} ${px(7)} ${px(11)} ${px(7)}`,
      }}
      onClick={() => onClick && onClick(reservation)}
    >
      <div className="flex flex-col items-start">
        <div
          className="flex"
          style={{
            gap: px(20),
          }}
        >
          {typeof sector?.icon === 'function' ? sector?.icon?.() : sector?.icon}
          {sector?.number && (
            <span
              className="self-end font-normal leading-[0.7] text-white opacity-50"
              style={{
                fontSize: px(
                  sector?.number?.length === 3 ? 20 : sector?.number?.length > 3 ? 15 : 32,
                ),
              }}
            >
              {sector?.number}
            </span>
          )}
        </div>
        <span
          className="font-normal leading-none text-white opacity-50"
          style={{
            fontSize: px(15),
            marginLeft: px(16),
            marginTop: px(5),
            marginBottom: px(13),
          }}
        >
          сектор
        </span>
        {startDate && (
          <span
            style={{
              fontSize: px(15),
              marginBottom: px(7),
            }}
            className="flex flex-col whitespace-nowrap text-left font-light leading-none text-white opacity-50"
          >
            {format(startDate, 'HH:mm dd ')}
            {format(startDate, 'LLLL', { locale: ru })?.slice(0, 3)?.toUpperCase?.()}
          </span>
        )}
        {endDate && (
          <span
            style={{
              fontSize: px(15),
            }}
            className="flex flex-col whitespace-nowrap text-left font-light leading-none text-white opacity-50"
          >
            {format(endDate, 'HH:mm dd ')}
            {format(endDate, 'LLLL', { locale: ru })?.slice(0, 3)?.toUpperCase?.()}
          </span>
        )}
        {(avatar ?? name) && (
          <div
            className="isolate flex h-full w-full items-center justify-center self-center overflow-hidden rounded-full bg-black"
            style={{
              background: 'white',
              width: px(40),
              height: px(40),
              marginTop: px(11),
            }}
          >
            {avatar ? (
              <img className="h-full w-full" src={avatar} alt="pin" />
            ) : (
              <span
                style={{
                  fontSize: px(20),
                  fontWeight: 400,
                }}
              >
                {name?.[0]}
              </span>
            )}
          </div>
        )}
      </div>
      {sector?.id && (
        <span
          style={{
            fontSize: px(15),
            gap: px(5),
          }}
          className="self-center font-light leading-none text-white opacity-50"
        >
          {String(sector.id).padStart(7, '0')}
        </span>
      )}
    </button>
  );
};

export default ReservationListBlockItem;
