import { px } from '@constants/Px';
import { format2DigitDate } from '@utils';
import React, { useMemo } from 'react';

import { CartTypeRu } from '@/new-architecture/booking/constants/types';
import { CardTypes } from '@/new-architecture/constants/card-types';

export const NotificationTypeInviteResponse = ({ item }) => {
  const notificationMessage = useMemo(
    () => ({
      eventName: item?.body?.eventName?.length > 0 ? `Объект: ${item?.body?.eventName}` : '',
      cardName: item?.body?.cardName?.length > 0 ? `Имя карты: ${item?.body?.cardName}` : '',
      cardType:
        item?.body?.cardType?.length > 0
          ? `Вид карты: ${
              item?.body?.cardType === CardTypes.CLUB
                ? CartTypeRu.CLUB
                : item?.body?.cardType === CardTypes.DISCOUNT
                  ? CartTypeRu.DISCOUNT
                  : CartTypeRu.PREFERENTIAL
            }`
          : '',
      cardStatus:
        item?.body?.cardStatus?.length > 0 ? `Статус карты: ${item?.body?.cardStatus}%` : '',
      cardActiveDate:
        item?.body?.cardActiveDate?.length > 0
          ? item?.body?.cardActiveDate === 'Бессрочно'
            ? 'Срок действия карты: Бессрочно'
            : `Срок действия карты: ${format2DigitDate(item?.body?.openUntill)}`
          : '',
      message: item?.body?.message?.length > 0 ? item?.body?.message : '',
      people: `Применение для (число Гостей): ${item?.body?.people === -1 ? '1+' : item?.body?.people}`,
    }),
    [item],
  );
  return (
    <div className="flex w-full flex-col items-start justify-start" style={{ gap: px(20) }}>
      <p>ЗАПРОС КАРТЫ:</p>
      <div className="flex w-full flex-col items-start justify-start">
        <p className="w-full break-words">{notificationMessage?.eventName}</p>
        <p className="w-full break-words">{notificationMessage?.cardName}</p>
        <p className="w-full break-words">{notificationMessage?.cardType}</p>
        <p className="w-full break-words">{notificationMessage?.cardStatus}</p>
        <p className="w-full break-words">{notificationMessage?.cardActiveDate}</p>
        <p className="w-full break-words">{notificationMessage?.people}</p>
      </div>
      {notificationMessage?.message && (
        <div className="flex w-full flex-col items-start justify-start">
          <h4 className="font-[400]">Комментарий:</h4>
          <p className="w-full break-words">{notificationMessage?.message}</p>
        </div>
      )}
      <div className="flex w-full flex-col items-start justify-start">
        <h4 className="font-[400]">Статус запроса:</h4>
        <p>Принят</p>
      </div>
    </div>
  );
};
export default NotificationTypeInviteResponse;
