import React, { useEffect, useMemo, useState } from 'react';
import { useBooking } from '@/new-architecture/booking/hooks';
import { px } from '@utils';
import { Header } from '@/new-architecture/booking/shared/header';
import { Icon } from '@/new-architecture/shared';
import TypesIcon from '@types/TypesIcon';
import { ReservationStatusForMenuTranslate } from '@/new-architecture/booking/constants/types';

export const ReservationPages = () => {
  const {
    data: { reservationStatus },
  } = useBooking();

  console.log('reservationStatus', reservationStatus);

  return (
    <main style={{ background: 'none' }}>
      <Header
        showHeaderTitle
        headerTitleText={ReservationStatusForMenuTranslate[reservationStatus]}
        showLeftIconElement={<div>123</div>}
        leftChildElement={
          <Icon
            type={TypesIcon.GAMESWHITE}
            viewBox="0 0 29.01 31.98"
            width={px(29.01)}
            height={px(31.98)}
          />
        }
      />
      <div
        style={{
          position: 'fixed',
          width: px(320),
          height: '100dvh',
          backgroundImage: `linear-gradient(to right, black, #13125E)`,
          backgroundRepeat: 'no-repeat',
          backgroundSize: '100dvw 100dvh',
          zIndex: -1,
        }}
      />
      <div
        style={{
          paddingRight: px(14),
          paddingLeft: px(14),
        }}
      >
        <div
          style={{
            paddingTop: px(14),
            marginBottom: px(14),
          }}
          className="flex justify-between"
        >
          <button type="button">
            <Icon
              type={TypesIcon.BOOKING_CHEARE_WT_TEXT}
              viewBox="0 0 29.1 33.31"
              width={px(29.1)}
              height={px(33.31)}
            />
          </button>
          <div
            className="flex justify-between"
            style={{
              width: px(159),
            }}
          >
            <button type="button" className="opacity-50">
              <Icon
                type={TypesIcon.SORT}
                viewBox="0 0 24 23.61"
                width={px(24)}
                height={px(23.61)}
                color="#ffffff"
              />
            </button>
            <button type="button">
              <Icon
                type={TypesIcon.HORISONTAL_WHITE}
                viewBox="0 0 28 8"
                width={px(28)}
                height={px(10)}
                color="#ffffff"
                fill="#FFFFFF"
              />
            </button>
            {/*TODO: heare!!!!!*/}
            <button type="button">
              <Icon
                type={TypesIcon.BOOKING_CHEARE_WT_TEXT}
                viewBox="0 0 29.1 33.31"
                width={px(29.1)}
                height={px(33.31)}
              />
            </button>
          </div>
        </div>
        <div>1233234234</div>
      </div>
    </main>
  );
};
export default ReservationPages;
