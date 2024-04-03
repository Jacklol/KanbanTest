import React, { useState } from 'react';

import { CheckboxFieldGroup } from '../../../shared/checkbox-field-group';
import SunIcon from '../../../shared/icon/icons/sun-moon.svg';
import { px } from '../../../utils';
import { SubscriptionCooperationTitle } from '../subscription-cooperation-title';
import { SubscriptionPeriod } from '../subscription-period';

const items = [
  {
    title: '1 месяц',
    coast: '9000',
    period: 1,
    profit: '0 %',
    id: 0,
  },
  {
    title: '3 месяц',
    period: 3,
    coast: '25650',
    profit: '5 %',
    id: 1,
  },
  {
    title: '6 месяц',
    period: 6,
    coast: '48600',
    profit: '10 %',
    id: 2,
  },
  {
    title: '12 месяц',
    period: 12,
    coast: '86400',
    profit: '20 %',
    id: 3,
  },
];

export const SubscriptionMoneyCooperation = props => {
  const {} = props;
  const [activeId, setActiveId] = useState('0');

  return (
    <div>
      <SubscriptionCooperationTitle
        title="Сотрудничество"
        description="Взаимодействие с сайто Бронируй и Играй. Условия и Правила. Стоимость и варианты"
      />
      <div style={{ gap: px(20), marginTop: px(20) }} className="flex flex-wrap justify-between">
        {items.map(({ title, coast, profit, id }) => (
          <div
            aria-hidden
            onClick={() => setActiveId(id)}
            style={{
              borderWidth: px(1),
              borderRadius: px(15),
              width: px(134),
              backgroundColor: id === activeId ? '#FFF' : '#212B35',
              padding: `${px(7)} ${px(15)} ${px(10)} ${px(18)}`,
            }}
            className=" flex flex-col items-center justify-center  border-solid"
            key={id}
          >
            <div className="w-fit">
              <img src={SunIcon} alt="" style={{ marginBottom: px(12) }} />
            </div>
            <p
              className={`${id === activeId ? 'text-[#000]' : 'text-[#FFF]'} text-center`}
              style={{ fontSize: px(20), lineHeight: px(26) }}
            >
              {title}
            </p>
            <p
              className={`${id === activeId ? 'text-[#00000080]' : 'text-[#FFFFFF80]'} text-center`}
              style={{ fontSize: px(10), lineHeight: px(13) }}
            >
              стоимость
            </p>
            <p
              className="text-center text-[#0A84FE]"
              style={{ fontSize: px(20), lineHeight: px(26) }}
            >
              {coast}
            </p>
            <p
              className={`${id === activeId ? 'text-[#00000080]' : 'text-[#FFFFFF80]'} text-center`}
              style={{ fontSize: px(10), lineHeight: px(13) }}
            >
              экономия
            </p>
            <p
              className={`${id === activeId ? 'text-[#000]' : 'text-[#FFF]'} text-center`}
              style={{ fontSize: px(10), lineHeight: px(13) }}
            >
              {profit}
            </p>
          </div>
        ))}
        <a
          className="text-black underline"
          style={{ fontSize: px(15), lineHeight: px(20) }}
          href="test"
        >
          Условия и Правила
        </a>
        <SubscriptionCooperationTitle
          title="Способы оплат"
          description="Оплачивайте подписку как вам удобно и пользуйтесь всеми возможностями личного кабинета"
        />
        <CheckboxFieldGroup
          scrollDisable
          withIcon={false}
          radio
          contentStyles={{ paddingLeft: '0px', paddingRight: '20px' }}
          items={[
            {
              styles: { border: 'none' },
              label: (
                <div>
                  <p>Самостоятельно</p>
                  <p style={{ fontSize: px(15), lineHeight: px(20) }}>
                    Оплачивайте вашу подписку не позже срока действия текущей
                  </p>
                </div>
              ),
              value: 'Самостоятельно',
            },
            {
              styles: { border: 'none' },
              label: (
                <div>
                  <p>Автоматически</p>
                  <p style={{ fontSize: px(15), lineHeight: px(20) }}>
                    <span className="!text-[#0A84FE]">Подключите вашу карту</span> Оплачивайте вашу
                    подписку не позже срока действия текущей
                  </p>
                </div>
              ),
              value: 'Автоматически',
            },
          ]}
          onChange={() => {}}
        />
        <SubscriptionPeriod period={items[activeId].period} />
      </div>
    </div>
  );
};

export default SubscriptionMoneyCooperation;
