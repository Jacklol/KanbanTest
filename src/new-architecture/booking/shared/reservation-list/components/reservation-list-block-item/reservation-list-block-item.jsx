import { COLORS } from '@colors';
import { px } from '@utils';
import { format } from 'date-fns';
import { ru } from 'date-fns/locale';
import { toZonedTime } from 'date-fns-tz';
import React from 'react';

export const ReservationListBlockItem = ({ reservation, onClick, style }) => {
  const { startDate, endDate, avatar, name, sector, timeZone, id } = reservation;

  const ISOToZonedTime = date => (timeZone ? toZonedTime(date, timeZone) : new Date(date));

  return (
    <button
      type="button"
      className="flex flex-col justify-between active:!border-[#0A84FE]"
      style={{
        height: px(207),
        width: px(110),
        minWidth: px(110),
        padding: `${px(16)} ${px(7)} ${px(9)} ${px(7)}`,
        border: `${px(1)} solid #444444`,
        borderRadius: px(12),
        ...style,
      }}
      onClick={() => (typeof onClick === 'function' ? onClick(reservation) : null)}
    >
      <div className="flex flex-col items-start">
        <div
          className=" flex w-full justify-between"
          style={{
            gap: px(23),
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
            marginTop: px(4),
            marginBottom: px(13),
            marginLeft: 'auto',
            marginRight: 'auto',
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
            {format(ISOToZonedTime(startDate), 'HH:mm dd ')}
            {format(ISOToZonedTime(startDate), 'LLLL', { locale: ru })
              ?.slice(0, 3)
              ?.toUpperCase?.()}
          </span>
        )}
        {endDate && (
          <span
            style={{
              fontSize: px(15),
            }}
            className="flex flex-col whitespace-nowrap text-left font-light leading-none text-white opacity-50"
          >
            {format(ISOToZonedTime(endDate), 'HH:mm dd ')}
            {format(ISOToZonedTime(endDate), 'LLLL', { locale: ru })?.slice(0, 3)?.toUpperCase?.()}
          </span>
        )}
        {(avatar?.length > 0 || name?.length > 0) && (
          <div
            className="isolate flex h-full w-full items-center justify-center self-center overflow-hidden rounded-full bg-black"
            style={{
              width: px(40),
              height: px(40),
              marginTop: px(13),
              background: COLORS.white,
            }}
          >
            {avatar?.length > 0 ? (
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
      {Number.isInteger(id) && (
        <span
          style={{
            fontSize: px(15),
            gap: px(5),
          }}
          className="self-center font-light leading-none text-white opacity-50"
        >
          {id}
        </span>
      )}
    </button>
  );
};

export default ReservationListBlockItem;
