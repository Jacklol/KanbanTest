import React from 'react';

import { px } from '../constants/Px';
// eslint-disable-next-line import/no-cycle
import { Checkbox } from '.';

export const AccessSettingsDiscounts = ({
  discountCard,
  discountCert,
  discountPromo,
  discountTicket,
  setDiscountCard,
  setDiscountCert,
  setDiscountPromo,
  setDiscountTicket,
}) => (
  <div style={{ marginBottom: px(39) }}>
    <p
      style={{ fontSize: px(20), lineHeight: px(27), marginBottom: px(20) }}
      className="font-normal"
    >
      Скидки при бронировании
    </p>
    <div className="flex items-center justify-between" style={{ marginBottom: px(20) }}>
      <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
        Клубные карты
      </p>
      <div style={{ paddingRight: px(8) }}>
        <Checkbox
          className="search-menu-filter-block-checkbox"
          checked={discountCard}
          onChange={() => setDiscountCard(!discountCard)}
        />
      </div>
    </div>

    <div className="flex items-center justify-between" style={{ marginBottom: px(20) }}>
      <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
        Подарочные сертификаты
      </p>
      <div style={{ paddingRight: px(8) }}>
        <Checkbox
          className="search-menu-filter-block-checkbox"
          checked={discountCert}
          onChange={() => setDiscountCert(!discountCert)}
        />
      </div>
    </div>

    <div className="flex items-center justify-between" style={{ marginBottom: px(20) }}>
      <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
        Промокоды
      </p>
      <div style={{ paddingRight: px(8) }}>
        <Checkbox
          className="search-menu-filter-block-checkbox"
          checked={discountPromo}
          onChange={() => setDiscountPromo(!discountPromo)}
        />
      </div>
    </div>

    <div className="flex items-center justify-between" style={{ marginBottom: px(20) }}>
      <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
        Купоны
      </p>
      <div style={{ paddingRight: px(8) }}>
        <Checkbox
          className="search-menu-filter-block-checkbox"
          checked={discountTicket}
          onChange={() => setDiscountTicket(!discountTicket)}
        />
      </div>
    </div>
  </div>
);

export default AccessSettingsDiscounts;
