import { px } from '@utils';
import { format } from 'date-fns';
import { ru } from 'date-fns/locale';
import { toZonedTime } from 'date-fns-tz';
import moment from 'moment';
import React, { useMemo } from 'react';

import { ReservationPin } from '../../../clock/components';

export const ReservationListItem = ({ reservation, onClick }) => {
  const { startDate, endDate, avatar, name, location, sector, id, surname, timeZone } = reservation;

  const ISOToZonedTime = date => (timeZone ? toZonedTime(date, timeZone) : new Date(date));

  const zonedStartDate = ISOToZonedTime(startDate);
  const zonedEndDate = ISOToZonedTime(endDate);

  return (
    <div
      style={{
        width: px(290),
      }}
    >
      <div
        className="flex"
        style={{
          height: px(35),
        }}
      >
        <span
          style={{
            fontSize: px(15),
            marginRight: px(10),
          }}
          className="select-none self-center font-normal leading-none text-white"
        >
          {format(zonedStartDate, 'HH:mm')}
        </span>
        <div
          style={{
            marginTop: px(-2),
          }}
        >
          <ReservationPin time="3:00" image={avatar} text={name?.[0]} notAbsolute />
        </div>
        <div
          className="flex flex-col justify-between"
          style={{
            marginLeft: px(45),
          }}
        >
          {name && (
            <p
              style={{
                fontSize: px(15),
              }}
              className="font-normal uppercase leading-none text-white"
            >
              {`${name} ${surname}`}
            </p>
          )}
          {location && (
            <span
              style={{
                fontSize: px(15),
              }}
              className="font-light leading-none text-white opacity-50"
            >
              {location}
            </span>
          )}
        </div>
      </div>
      <div
        style={{
          borderLeft: `${px(1.5)} solid white`,
          padding: `${px(5)} 0 ${px(5)} ${px(15)}`,
          marginLeft: px(62),
          marginTop: px(8),
          marginBottom: px(8),
          gap: px(14),
        }}
        className="flex flex-col"
      >
        <button
          type="button"
          className="group flex"
          onClick={() => onClick && onClick(reservation)}
          style={{
            gap: px(10),
          }}
        >
          <div
            style={{
              width: px(43),
              height: px(43),
              minHeight: px(43),
              minWidth: px(43),
              borderRadius: px(8),
              border: `${px(1)} solid #444444`,
            }}
            className="flex items-center justify-center group-active:!border-[#0A84FE]"
          >
            {typeof sector?.icon === 'function' ? sector?.icon?.() : sector?.icon}
          </div>
          <span
            style={{
              fontSize: px(15),
              gap: px(5),
            }}
            className="flex flex-col self-center text-left font-light leading-none text-white opacity-50"
          >
            <span>
              {sector?.number === undefined ? null : <span>Сектор {sector.number}</span>}
              {sector?.type === undefined ? null : (
                <span>
                  {sector?.number ? ', ' : ''}
                  {sector.type}
                </span>
              )}
            </span>
            {sector?.id === undefined ? null : <span>№ {id}</span>}
          </span>
        </button>
        <span
          style={{
            fontSize: px(15),
          }}
          className="flex flex-col text-left font-light leading-none text-white opacity-50"
        >
          {format(zonedStartDate, 'HH:mm dd ')}
          {format(zonedStartDate, 'LLLL', { locale: ru })?.slice(0, 3)?.toUpperCase?.()} -{' '}
          {format(zonedEndDate, 'HH:mm dd ')}
          {format(zonedEndDate, 'LLLL', { locale: ru })?.slice(0, 3)?.toUpperCase?.()}
        </span>
      </div>
    </div>
  );
};

export default ReservationListItem;
