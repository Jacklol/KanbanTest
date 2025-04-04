/* eslint-disable jsx-a11y/click-events-have-key-events */
import { format } from 'date-fns-tz';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

import RegistrationCardModal from '@/components/registration-card-modal';

import { getVisit } from '../../actions/visit/thunks';
import { Main } from '../../components';
import { addLeadingZeros } from '../../constants/Function';
import { px } from '../../constants/Px';
import { visitSelector } from '../../selectors/visit';

export const History = () => {
  const dispatch = useDispatch();
  const [activeRegistrationCardUser, setActiveRegistrationCardUser] = useState(null);
  const visit = useSelector(visitSelector);

  useEffect(() => {
    dispatch(getVisit());
  }, []);

  return (
    <Main title="История посещен..." light paddingBottom fixed paddingTop={60}>
      <p
        style={{
          fontSize: px(15),
          lineHeight: px(20),
          paddingBottom: px(37),
        }}
        className="font-normal"
      >
        Заметили, что кто-то посещает систему без Вашего согласия? Измените код доступа в настройках
        личного кабинета
      </p>
      <div
        style={{
          gap: px(24),
        }}
        className="flex flex-col"
      >
        {visit?.map(item => (
          <div key={item?.id}>
            <p
              className="font-normal"
              style={{
                fontSize: px(20),
                lineHeight: px(26),
              }}
            >
              Вход в{' '}
              <Link
                to={item.cabinetType ? `/${item.cabinetType}/${item?.cabinetId}` : '/profile'}
                className="text-[#0A84FE]"
              >
                {item?.cabinetId}
              </Link>{' '}
              кабинет:
              <br />
            </p>
            <p
              style={{
                fontSize: px(15),
                lineHeight: px(20),
                marginRight: px(9),
                marginTop: px(-1),
              }}
              className="font-normal "
            >
              {format(item?.createdAt, 'dd.MM.yyy HH.mm')}
            </p>
            <p
              style={{
                fontSize: px(15),
                lineHeight: px(20),
                marginRight: px(9),
                marginTop: px(-1),
              }}
              className="font-normal "
            >
              {item?.device === 'mobile' ? 'Мобильная версия' : 'ПК версия'}
            </p>

            <div
              style={{
                fontSize: px(15),
                lineHeight: px(20),
                marginTop: px(-1),
              }}
              className="font-normal "
            >
              {item?.deviceInfo}
            </div>
            <p
              className="font-normal"
              style={{
                display: 'grid',
                gridTemplateColumns: 'max-content max-content',
                columnGap: px(8),
                fontSize: px(15),
                lineHeight: px(20),
              }}
            >
              <span>ID Владельца:</span>
              <span
                onClick={() => setActiveRegistrationCardUser(item?.ownerId)}
                className="text-[#0A84FE]"
              >
                {addLeadingZeros(item?.ownerId)}
              </span>
              <span>ID Посетителя: </span>
              <span
                onClick={() => setActiveRegistrationCardUser(item?.visitorId)}
                className="text-[#0A84FE]"
              >
                {addLeadingZeros(item?.visitorId)}
              </span>
            </p>
          </div>
        ))}
      </div>
      <RegistrationCardModal
        data={{
          profileId: activeRegistrationCardUser,
          eventId: activeRegistrationCardUser,
        }}
        onClose={() => setActiveRegistrationCardUser(null)}
        isOpen={Boolean(activeRegistrationCardUser)}
      />
    </Main>
  );
};
