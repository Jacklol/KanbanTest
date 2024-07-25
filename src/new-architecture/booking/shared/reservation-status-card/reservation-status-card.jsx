/* eslint-disable react/jsx-no-useless-fragment */
import React, { useMemo } from 'react';

import { TypesIcon } from '../../../../types/TypesIcon';
import { Icon } from '../../../shared';
import { px } from '../../../utils';

const ReservationStatusType = {
  PENDING: 'PENDING',
  CANCELLED: 'CANCELLED',
  REJECTED: 'REJECTED',
  CONFIRMED: 'CONFIRMED',
};

export const ReservationStatusCard = ({ reserve }) => {
  const currentTime = new Date();
  const startTime = new Date(reserve?.startDate);

  const hoursUntil = useMemo(
    () => Math.floor((startTime - currentTime) / (1000 * 60 * 60)),
    [startTime, currentTime],
  );

  const minutesUntil = useMemo(
    () => Math.floor((startTime - currentTime - hoursUntil * (1000 * 60 * 60)) / (1000 * 60)),
    [startTime, currentTime, hoursUntil],
  );

  return (
    <div
      className="flex flex-col items-center"
      style={{
        width: px(140),
        height: px(reserve?.status === 'CONFIRMED' && hoursUntil > 0 ? 388 : 250),
        paddingTop: px(20),
        borderColor: '#444444',
        borderWidth: px(1),
        borderRadius: px(15),
      }}
    >
      {/* Предстоящее */}
      {reserve?.status === 'CONFIRMED' && hoursUntil > 0 && (
        <>
          <div style={{ marginBottom: px(40) }}>
            <Icon viewBox="0 0 41 41" width={px(41)} height={px(41)} type={TypesIcon.REDCLOSEMIN} />
          </div>
          <p
            style={{
              marginBottom: px(39),
              fontSize: px(15),
              lineHeight: px(20),
              fontWeight: 400,
              color: '#0A84FE',
            }}
          >
            ОТКАЗ В ЗАЕЗДЕ
          </p>
          <p
            style={{
              marginBottom: px(4),
              fontSize: px(10),
              lineHeight: px(14),
              color: '#ffffff',
              opacity: 0.5,
            }}
          >
            ДО НАЧАЛА БРОНИ
          </p>
          <p
            className="flex items-end"
            style={{
              gap: px(6),
              marginBottom: px(13),
              fontSize: px(20),
              lineHeight: px(27),
              color: '#ffffff',
              opacity: 0.5,
            }}
          >
            <span>{hoursUntil}</span>
            <span
              style={{ fontSize: px(6), lineHeight: px(13), fontWeight: 400, color: '#05FCDD' }}
            >
              ч.
            </span>
            <span>{minutesUntil}</span>
            <span
              style={{ fontSize: px(6), lineHeight: px(13), fontWeight: 400, color: '#05FCDD' }}
            >
              мин.
            </span>
          </p>
          <p
            style={{
              marginBottom: px(4),
              fontSize: px(10),
              lineHeight: px(14),
              color: '#ffffff',
              opacity: 0.5,
            }}
          >
            ДО ОТМЕНЫ БЕЗ ШТРАФА
          </p>
          <p
            className="flex items-end"
            style={{
              gap: px(6),
              marginBottom: px(13),
              fontSize: px(20),
              lineHeight: px(27),
              color: '#FF0A0A',
            }}
          >
            <span>{hoursUntil - 120 > 0 ? hoursUntil - 120 : 0}</span>
            <span
              style={{
                fontSize: px(6),
                lineHeight: px(13),
                fontWeight: 400,
                color: '#05FCDD',
                opacity: 0.5,
              }}
            >
              ч.
            </span>
            <span>{hoursUntil - 120 > 0 ? minutesUntil : 0}</span>
            <span
              style={{
                fontSize: px(6),
                lineHeight: px(13),
                fontWeight: 400,
                color: '#05FCDD',
                opacity: 0.5,
              }}
            >
              мин.
            </span>
          </p>
        </>
      )}

      {/* CURRENT */}
      {reserve?.status === 'CONFIRMED' && hoursUntil < 0 && (
        <>
          <div style={{ marginBottom: px(19) }}>
            <Icon
              viewBox="0 0 19.901 22.643"
              width={px(34, 17)}
              height={px(41)}
              type={TypesIcon.HEADERBELL}
              fill="#39CA1C"
            />
          </div>
          <p
            style={{
              marginBottom: px(39),
              fontSize: px(10),
              lineHeight: px(14),
              fontWeight: 300,
              color: '#FFFFFF',
              opacity: 0.5,
            }}
          >
            ДАЙТЕ ЗНАТЬ
          </p>
          <p
            style={{
              marginBottom: px(40),
              fontSize: px(15),
              lineHeight: px(20),
              color: '#ffffff',
            }}
          >
            ЗАДЕРЖКА
          </p>
          <p
            className="flex items-end"
            style={{
              gap: px(6),
              marginBottom: px(13),
              fontSize: px(20),
              lineHeight: px(27),
              color: '#FF0A0A',
            }}
          >
            <span>{-hoursUntil}</span>
            <span
              style={{
                fontSize: px(6),
                lineHeight: px(13),
                fontWeight: 400,
                color: '#05FCDD',
                opacity: 0.5,
              }}
            >
              ч.
            </span>
            <span>{60 - minutesUntil}</span>
            <span
              style={{
                fontSize: px(6),
                lineHeight: px(13),
                fontWeight: 400,
                color: '#05FCDD',
                opacity: 0.5,
              }}
            >
              мин.
            </span>
          </p>
        </>
      )}
      {/* REJECTED */}
      {/* <>
        <div style={{ marginBottom: px(40) }}>
          <Icon viewBox="0 0 41 41" width={px(41)} height={px(41)} type={TypesIcon.REDCLOSEMIN} />
        </div>
        <p
          style={{
            marginBottom: px(19),
            fontSize: px(15),
            lineHeight: px(20),
            fontWeight: 400,
            color: '#0A84FE',
          }}
        >
          ОТКАЗ В ЗАЕЗДЕ
        </p>
        <p
          style={{
            marginBottom: px(10),
            fontSize: px(10),
            lineHeight: px(14),
            color: '#FFFFFF',
            opacity: 0.5,
          }}
        >
          ОТКАЗ ПОДТВЕРЖДЕН
        </p>
        <div style={{ marginBottom: px(30) }}>
          <Icon
            viewBox="0 0 37.423 40.211"
            width={px(36.35)}
            height={px(39.11)}
            type={TypesIcon.FINGER}
          />
        </div>
        <p
          style={{
            marginBottom: px(4),
            fontSize: px(10),
            lineHeight: px(14),
            color: '#FFFFFF',
            opacity: 0.5,
          }}
        >
          СУММА К ВОЗВРАТУ
        </p>
        <p
          className="flex items-end"
          style={{
            gap: px(6),
            marginBottom: px(15),
            fontSize: px(20),
            lineHeight: px(27),
            color: '#ffffff',
            opacity: 0.5,
          }}
        >
          <span>2500</span>
          <span style={{ fontSize: px(6), lineHeight: px(19), fontWeight: 400, color: '#05FCDD' }}>
            РУБ.
          </span>
        </p>
        <p style={{ marginBottom: px(23), fontSize: px(10), lineHeight: px(14) }}>
          ВОЗВРАТ ПОДТВЕРЖДЕН
        </p>
        <div>
          <Icon
            viewBox="0 0 32.988 41.772"
            width={px(19.59)}
            height={px(24.81)}
            type={TypesIcon.CONFIRMGREEN}
          />
        </div>
      </> */}
    </div>
  );
};

export default ReservationStatusCard;
