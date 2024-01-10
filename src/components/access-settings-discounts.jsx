import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';

import { updateGroup } from '../actions/allow-group/thunks';
import { px } from '../constants/Px';
import { Checkbox } from '.';

export const AccessSettingsDiscounts = ({ data }) => {
  const [card, setCard] = useState(false);
  const [cert, setCert] = useState(false);
  const [promo, setPromo] = useState(false);
  const [ticket, setTicket] = useState(false);
  const dispatch = useDispatch();

  useEffect(() => {
    if (data) dispatch(
      updateGroup({
        data: {
          discounts: [
            card ? 'card' : '',
            cert ? 'cert' : '',
            promo ? 'promo' : '',
            ticket ? 'ticket' : '',
          ],
        },
        id: data.id,
      }),
    );
  }, [card, cert, promo, ticket]);

  useEffect(() => {
    data && data?.discounts?.length > 0 && setCert(data?.discounts?.includes('cert'));
    data && data?.discounts?.length > 0 && setCard(data?.discounts?.includes('card'));
    data && data?.discounts?.length > 0 && setPromo(data?.discounts?.includes('promo'));
    data && data?.discounts?.length > 0 && setTicket(data?.discounts?.includes('ticket'));
  }, []);

  return (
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
            checked={card}
            onChange={() => setCard(!card)}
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
            checked={cert}
            onChange={() => setCert(!cert)}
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
            checked={promo}
            onChange={() => setPromo(!promo)}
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
            checked={ticket}
            onChange={() => setTicket(!ticket)}
          />
        </div>
      </div>
    </div>
  );
};

export default AccessSettingsDiscounts;
