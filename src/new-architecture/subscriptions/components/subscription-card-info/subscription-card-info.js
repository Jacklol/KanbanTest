import React, { useMemo } from 'react';

import { CardInformation } from '../../../shared';
import { px } from '../../../utils';
import {
  staticSubscriptionsInfoKeys,
  subscriptionsInfoKeys,
  subscriptionsInfoTitle,
  subscriptionsPaymentTypes,
} from '../../constants/subscriptions';
import { SubscriptionMoneyCooperation } from '../subscription-money-cooperation';
import { SubscriptionPercentCooperation } from '../subscription-percent-cooperation';

const percentCooperationData = [
  {
    title: 'Сотрудничество',
    description:
      'Взаимодействие с сайтом Бронируй и Играй. Условия и Правила. Стоимость и варианты',
    onChange: i => console.log('$$$ i', i),
    radioItems: [
      {
        title: 'Классика',
        description: 'Полное подключение с заполнением форм,  гарантиии техническая поддержка',
        warningText: 'Стоимость - 20 % от поступлений',
        value: 'Классика',
        link: 'test',
      },
      {
        title: 'Премиум',
        description: 'Классика + собственный виртуальный ассистент для работы с клиентами',
        warningText: 'Стоимость - 25 % от поступлений',
        value: 'Премиум',
        link: 'test',
      },
    ],
  },
  {
    title: 'Способы оплат',
    description:
      'Периодичность переводов на мой счет не позднее пяти календарных дней с начала нового периода',
    onChange: i => console.log('$$$ i', i),
    radioItems: [
      {
        title: 'На р/сч. организации',
        description: 'По договору с ИП, ООО, АО, …',
        warningText: 'Плюс - 0 %',
        value: 'На р/сч. организации',
      },
      {
        title: 'Физическому лицу',
        description: 'Перевод через СБП, счет карты текущий счет, …',
        warningText: 'Плюс - 5 %',
        value: 'Физическому лицу',
        isNewLineWarning: false,
      },
    ],
  },
  {
    title: 'Варианты оплат',
    containerStyles: { gap: px(20) },
    description:
      'Периодичность переводов на мой счет (не позднее пяти календарных дней с начала нового периода)',
    onChange: i => console.log('$$$ i', i),
    radioItems: [
      {
        title: 'Еженедельно',
        value: 'Еженедельно',
      },
      {
        title: '2 раза в месяц',
        value: '2 раза в месяц',
      },
      {
        title: '1 раза в месяц',
        value: '1 раза в месяц',
      },
    ],
  },
];

export const SubscriptionCardInfo = props => {
  const { scrollRef, paymentType, isOpened, setIsOpened } = props;

  const staticData = useMemo(
    () =>
      staticSubscriptionsInfoKeys.map((item, index) => ({
        id: index,
        title: { label: subscriptionsInfoTitle[item] },
        value: (
          <span className={`${item === subscriptionsInfoKeys.status ? 'text-[#F70303]' : ''}`}>
            {props[item]}
          </span>
        ),
      })),
    [props],
  );

  const index = useMemo(() => (isOpened ? 0 : undefined), [isOpened]);

  return (
    <div
      className=" footer__dropdowns"
      style={{
        background: 'white',
      }}
    >
      <CardInformation data={staticData} />
      <div className="w-full" ref={scrollRef}>
        <CardInformation
          index={index}
          handleComponentClick={() => setIsOpened(!isOpened)}
          data={[
            {
              id: subscriptionsInfoKeys.cooperation,
              title: { label: 'Условия подписки' },
              text:
                paymentType === subscriptionsPaymentTypes.percent ? (
                  <SubscriptionPercentCooperation data={percentCooperationData} />
                ) : (
                  <SubscriptionMoneyCooperation />
                ),
            },
          ]}
          dropDown
        />
        <CardInformation
          dropDown
          data={[{ id: 'Соглашение', title: { label: 'Соглашение' }, text: '' }]}
        />
      </div>
    </div>
  );
};
export default SubscriptionCardInfo;
