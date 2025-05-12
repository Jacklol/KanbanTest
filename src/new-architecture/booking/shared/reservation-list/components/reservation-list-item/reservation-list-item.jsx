import { px } from '@utils';
import { format } from 'date-fns';
import { ru } from 'date-fns/locale';
import { toZonedTime } from 'date-fns-tz';
import React from 'react';

import { PlaceTypes } from '@/new-architecture/booking/constants/types';

import { ReservationPin } from '../../../clock/components';

export const ReservationListItem = ({ reservation, onClick, style }) => {
  const { startDate, endDate, avatar, name, location, sector, id, surname, timeZone } = reservation;

  const ISOToZonedTime = date => (timeZone ? toZonedTime(date, timeZone) : new Date(date));
  const sectorConditions = [
    ...(sector.place?.map(item => item.name) || []),
    ...(sector.objects || []),
    ...(sector.services || []),
  ];

  const sectorTypes = sectorConditions.reduce(
    (acc, curr) =>
      acc +
      (PlaceTypes[curr]?.length > 0 ? `${acc.length > 0 ? ', ' : ''}${PlaceTypes[curr]}` : ''),
    '',
  );

  const zonedStartDate = ISOToZonedTime(startDate);
  const zonedEndDate = ISOToZonedTime(endDate);

  return (
    <div
      style={{
        marginTop: px(18),
        width: px(290),
        ...style,
      }}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'max-content max-content minmax(0, 1fr)',
          alignItems: 'center',
          gap: px(10),
          height: px(35),
        }}
      >
        <span
          style={{
            fontSize: px(15),
          }}
          className="select-none self-center font-light leading-none text-white"
        >
          {format(zonedStartDate, 'HH:mm')}
        </span>
        <div
          style={{
            width: px(38.5),
          }}
        >
          <ReservationPin image={avatar} text={name?.[0]} notAbsolute />
        </div>
        <div className="flex flex-col justify-between" style={{ marginLeft: px(1) }}>
          {name && (
            <p
              style={{
                fontSize: px(15),
                lineHeight: px(15),
                marginBottom: location ? px(5) : 0,
                display: '-webkit-box',
                WebkitLineClamp: 1,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
                wordBreak: 'break-all',
                textOverflow: 'ellipsis',
              }}
              className="font-light uppercase leading-none text-white"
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
          padding: `${px(4)} 0 ${px(5)} ${px(14)}`,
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
              borderRadius: px(10),
              border: `${px(1)} solid #444444`,
            }}
            className="flex items-center justify-center group-active:!border-[#0A84FE]"
          >
            {typeof sector?.icon === 'function' ? sector?.icon?.() : sector?.icon}
          </div>
          <span
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: px(5),
            }}
            className="text-left font-light  text-white opacity-50"
          >
            <div
              style={{
                fontSize: px(15),
                lineHeight: px(15),
              }}
            >
              {sector?.location?.type === 'SERVICE'
                ? sectorTypes.charAt(0).toUpperCase() + sectorTypes.slice(1)
                : `Сектор ${sector.number ?? 'неизвестен'}  `}
              {sector?.type && `${sector?.number ? ', ' : ''} ${sector?.type}`}
            </div>
            {id && (
              <div
                style={{
                  fontSize: px(15),
                  lineHeight: px(15),
                }}
              >
                № {id}
              </div>
            )}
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
