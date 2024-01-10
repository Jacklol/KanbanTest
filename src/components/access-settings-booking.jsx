import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';

import { updateGroup } from '../actions/allow-group/thunks';
import { px } from '../constants/Px';
import { Checkbox } from '.';

export const AccessSettingsBooking = ({ data }) => {
  const [card, setCard] = useState(false);
  const [recomendation, setRecomendation] = useState(false);
  const [team, setTeam] = useState(false);
  const [club, setClub] = useState(false);
  const [book, setBook] = useState(false);
  const dispatch = useDispatch();

  useEffect(() => {
    if (data)
      dispatch(
        updateGroup({
          data: {
            booking: [
              card ? 'card' : '',
              recomendation ? 'recomendation' : '',
              team ? 'team' : '',
              club ? 'club' : '',
              book ? 'book' : '',
            ],
          },
          id: data.id,
        }),
      );
  }, [card, recomendation, team, club, book]);

  useEffect(() => {
    data && data?.booking?.length > 0 && setRecomendation(data?.booking?.includes('recomendation'));
    data && data?.booking?.length > 0 && setCard(data?.booking?.includes('card'));
    data && data?.booking?.length > 0 && setTeam(data?.booking?.includes('team'));
    data && data?.booking?.length > 0 && setClub(data?.booking?.includes('club'));
    data && data?.booking?.length > 0 && setBook(data?.booking?.includes('book'));
  }, []);

  return (
    <div style={{ marginBottom: px(39) }}>
      <p
        style={{ fontSize: px(20), lineHeight: px(27), marginBottom: px(20) }}
        className="font-normal"
      >
        Бронирование при наличии
      </p>
      <div className="flex items-center justify-between" style={{ marginBottom: px(20) }}>
        <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
          Клубная карта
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
          Рекомендации
        </p>
        <div style={{ paddingRight: px(8) }}>
          <Checkbox
            className="search-menu-filter-block-checkbox"
            checked={recomendation}
            onChange={() => setRecomendation(!recomendation)}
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
            checked={team}
            onChange={() => setTeam(!team)}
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
            checked={club}
            onChange={() => setClub(!club)}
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
            checked={book}
            onChange={() => setBook(!book)}
          />
        </div>
      </div>
    </div>
  );
};

export default AccessSettingsBooking;
