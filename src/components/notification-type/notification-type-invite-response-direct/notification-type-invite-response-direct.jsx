import { px } from '@constants/Px';
import { format2DigitDate } from '@utils';
import React, { useMemo } from 'react';

import { CardTypes } from '@/new-architecture/constants/card-types';
import { CardTypesLocalization } from '@/new-architecture/constants/card-types/localization';

export const NotificationTypeInviteResponseDirect = ({ item }) => {
  const notificationMessage = useMemo(
    () => ({
      eventName: item?.body?.eventName?.length > 0 ? `Объект: ${item?.body?.eventName}` : '',
      cardName: item?.body?.cardName?.length > 0 ? `Имя карты: ${item?.body?.cardName}` : '',
      cardType: item?.body?.cardType
        ? `Вид карты: ${
            item?.body?.cardType === CardTypes.CLUB
              ? CardTypesLocalization.CLUB
              : item?.body?.cardType === CardTypes.DISCOUNT
                ? CardTypesLocalization.DISCOUNT
                : CardTypesLocalization.PREFERENTIAL
          }`
        : '',
      cardStatus:
        item?.body?.cardStatus?.length > 0 ? `Статус карты: ${item?.body?.cardStatus}%` : '',
      cardActiveDate: item?.body?.cardActiveDate
        ? item?.body?.cardActiveDate === 'Бессрочно'
          ? 'Срок действия карты: Бессрочно'
          : `Срок действия карты: ${format2DigitDate(item?.body?.openUntill)}`
        : '',
      message: item?.body?.message?.length > 0 ? `${item?.body?.message}` : '',
    }),
    [item],
  );
  return (
    <div className="flex w-full flex-col items-start justify-start" style={{ gap: px(20) }}>
      <p>ВРУЧЕНИЕ КАРТЫ:</p>
      <div className="flex w-full flex-col items-start justify-start">
        <p className="w-full break-words">{notificationMessage?.eventName}</p>
        <p className="w-full break-words">{notificationMessage?.cardName}</p>
        <p className="w-full break-words">{notificationMessage?.cardType}</p>
        <p className="w-full break-words">{notificationMessage?.cardStatus}</p>
        <p className="w-full break-words">{notificationMessage?.cardActiveDate}</p>
      </div>
      {notificationMessage?.message && (
        <div className="flex w-full flex-col items-start justify-start">
          <h4 className="font-[400]">Комментарий:</h4>
          <p className="w-full break-words">{notificationMessage?.message}</p>
        </div>
      )}
    </div>
  );
};
export default NotificationTypeInviteResponseDirect;
