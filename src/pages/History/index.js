/* eslint-disable jsx-a11y/click-events-have-key-events */
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import RegistrationCardModal from '@/components/registration-card-modal';

import { getVisit } from '../../actions/visit/thunks';
import { Main } from '../../components';
import { addLeadingZeros, getFormatDate } from '../../constants/Function';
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
              Вход в {item?.cabinetId} кабинет:
              <br />
            </p>
            <div className="flex flex-row">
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
            </div>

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
            <p className="font-normal">
              <div
                style={{
                  fontSize: px(15),
                  lineHeight: px(20),
                  marginTop: px(-1),
                }}
              >
                ID Владельца: &nbsp;
                <span
                  onClick={() => setActiveRegistrationCardUser(item?.ownerId)}
                  className="text-[#0A84FE]"
                >
                  {addLeadingZeros(item?.ownerId)}
                </span>
              </div>
              <div
                style={{
                  fontSize: px(15),
                  lineHeight: px(20),
                  marginTop: px(-1),
                }}
              >
                ID Посетителя: &nbsp;
                <span
                  onClick={() => setActiveRegistrationCardUser(item?.visitorId)}
                  className="text-[#0A84FE]"
                >
                  {addLeadingZeros(item?.visitorId)}
                </span>
              </div>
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
