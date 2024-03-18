import React from 'react';

import { px } from '../constants/Px';
// eslint-disable-next-line import/no-cycle
import { Checkbox } from '.';

export const AccessSettingsBooking = ({
  bookingCard,
  bookingRecomendation,
  bookingTeam,
  bookingClub,
  bookingBook,
  tripsPhoto,
  setBookingCard,
  setBookingRecomendation,
  setBookingTeam,
  setBookingClub,
  setBookingBook,
  setTripsPhoto,
}) => (
  <div style={{ marginBottom: px(39) }}>
    <p
      style={{ fontSize: px(20), lineHeight: px(27), marginBottom: px(20) }}
      className="font-normal"
    >
      Бронирование при наличии
    </p>
    <div className="flex items-center justify-between" style={{ marginBottom: px(20) }}>
      <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
        Фото ваших выездов
      </p>
      <div style={{ paddingRight: px(8) }}>
        <Checkbox
          className="search-menu-filter-block-checkbox"
          checked={bookingCard}
          onChange={() => setTripsPhoto(!tripsPhoto)}
        />
      </div>
    </div>
    <div className="flex items-center justify-between" style={{ marginBottom: px(20) }}>
      <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
        Клубная карта
      </p>
      <div style={{ paddingRight: px(8) }}>
        <Checkbox
          className="search-menu-filter-block-checkbox"
          checked={bookingCard}
          onChange={() => setBookingCard(!bookingCard)}
        />
      </div>
    </div>
    <div className="flex items-center justify-between" style={{ marginBottom: px(20) }}>
      <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
        Клубная карта
      </p>
      <div style={{ paddingRight: px(8) }}>
        <Checkbox
          className="search-menu-filter-block-checkbox"
          checked={bookingCard}
          onChange={() => setBookingCard(!bookingCard)}
        />
      </div>
    </div>

    <div className="flex items-center justify-between" style={{ marginBottom: px(20) }}>
      <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
        Рекомендации
      </p>
      <div style={{ paddingRight: px(8) }}>
        <Checkbox
          className="search-menu-filter-block-checkbox"
          checked={bookingRecomendation}
          onChange={() => setBookingRecomendation(!bookingRecomendation)}
        />
      </div>
    </div>

    <div className="flex items-center justify-between" style={{ marginBottom: px(20) }}>
      <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
        Спортивная команда
      </p>
      <div style={{ paddingRight: px(8) }}>
        <Checkbox
          className="search-menu-filter-block-checkbox"
          checked={bookingTeam}
          onChange={() => setBookingTeam(!bookingTeam)}
        />
      </div>
    </div>

    <div className="flex items-center justify-between" style={{ marginBottom: px(20) }}>
      <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
        Спортивный клуб
      </p>
      <div style={{ paddingRight: px(8) }}>
        <Checkbox
          className="search-menu-filter-block-checkbox"
          checked={bookingClub}
          onChange={() => setBookingClub(!bookingClub)}
        />
      </div>
    </div>

    <div className="flex items-center justify-between" style={{ marginBottom: px(20) }}>
      <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
        Книжка спортсмена
      </p>
      <div style={{ paddingRight: px(8) }}>
        <Checkbox
          className="search-menu-filter-block-checkbox"
          checked={bookingBook}
          onChange={() => setBookingBook(!bookingBook)}
        />
      </div>
    </div>
  </div>
);

export default AccessSettingsBooking;
