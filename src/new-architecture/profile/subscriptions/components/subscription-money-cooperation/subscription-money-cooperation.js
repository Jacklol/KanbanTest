import { lazy, Suspense, useEffect, useMemo, useState } from 'react';

import { CheckboxFieldGroup } from '../../../../shared/checkbox-field-group';
import { px } from '../../../../utils';
import { SubscriptionCooperationTitle } from '../subscription-cooperation-title';
import { SubscriptionPeriod } from '../subscription-period';

const LogoIcon = lazy(() => import('@/new-architecture/icons/logo'));

export const SubscriptionMoneyCooperation = props => {
  const { fields, setFields, subscription, onClick } = props;
  const [activeId, setActiveId] = useState(0);

  useEffect(() => {
    setActiveId(
      fields?.cooperation === '12 месяцев'
        ? 3
        : fields?.cooperation === '6 месяцев'
          ? 2
          : fields?.cooperation === '3 месяца'
            ? 1
            : 0
    );
  }, [fields?.cooperation]);

  const items = useMemo(
    () => [
      {
        title: '1 месяц',
        coast: subscription.status - (subscription.rates[0].persantage / 100) * subscription.status,
        period: 1,
        profit: `${subscription?.rates?.[0]?.persantage} %`,
        id: 0,
      },
      {
        title: '3 месяца',
        period: 3,
        coast:
          subscription.status * 3 -
          (subscription.rates[1].persantage / 100) * (subscription.status * 3),
        profit: `${subscription?.rates?.[1]?.persantage} %`,
        id: 1,
      },
      {
        title: '6 месяцев',
        period: 6,
        coast:
          subscription.status * 6 -
          (subscription.rates[2].persantage / 100) * (subscription.status * 6),
        profit: `${subscription?.rates?.[2]?.persantage} %`,
        id: 2,
      },
      {
        title: '12 месяцев',
        period: 12,
        coast:
          subscription.status * 12 -
          (subscription.rates[3].persantage / 100) * (subscription.status * 12),
        profit: `${subscription?.rates?.[3]?.persantage} %`,
        id: 3,
      },
    ],
    [subscription]
  );

  return (
    <div>
      <SubscriptionCooperationTitle
        title="Сотрудничество"
        description="Взаимодействие с платформой Бронируй Рыбылку. Условия и Правила. Стоимость и варианты"
      />
      <div style={{ gap: px(20), marginTop: px(20) }} className="flex flex-wrap justify-between">
        {items.map(({ title, coast, profit, id }) => (
          <div
            aria-hidden
            onClick={() => {
              setActiveId(id);
              setFields({
                cooperation: items[id]?.title,
              });
            }}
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
            <div
              className="w-fit overflow-hidden"
              style={{ borderRadius: px(15), backgroundColor: 'white', marginBottom: px(10) }}
            >
              <Suspense fallback={null}>
                <LogoIcon style={{ width: px(30), height: px(30), padding: px(5) }} />
              </Suspense>
            </div>
            <p
              className={`${
                id === activeId ? 'text-[#000]' : 'text-[#FFF]'
              } whitespace-nowrap text-center font-normal uppercase`}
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
              className="text-center font-normal text-[#0A84FE]"
              style={{ fontSize: px(20), lineHeight: px(26) }}
            >
              {coast === 0 ? 1 : coast}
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
        <div style={{ marginBottom: px(20) }}>
          <a
            className="text-black underline"
            style={{ fontSize: px(15), lineHeight: px(20) }}
            href="test"
            onClick={onClick}
          >
            Условия и Правила
          </a>
        </div>

        <SubscriptionCooperationTitle
          title="Способы оплат"
          description="Оплачивайте подписку как вам удобно и пользуйтесь всеми возможностями личного кабинета"
        />
        <CheckboxFieldGroup
          scrollDisable
          withIcon={false}
          radio
          containerStyles={{ marginTop: px(-23) }}
          contentStyles={{ paddingLeft: '0px', paddingRight: '20px' }}
          value={fields?.paymentMethod}
          items={[
            {
              id: 1,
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
              id: 2,
              styles: { border: 'none', opacity: 0.3 },
              label: (
                <div>
                  <p>Автоматически</p>
                  <p style={{ fontSize: px(15), lineHeight: px(20) }}>
                    <span className="!text-[#0A84FE]">Подключите вашу карту</span> к системе и
                    наслаждайтесь работой
                  </p>
                </div>
              ),
              value: 'Автоматически',
            },
          ]}
          onChange={paymentMethod => setFields({ paymentMethod })}
        />
        <div style={{ marginTop: px(-20) }}>
          <SubscriptionPeriod
            period={items[activeId].period}
            startDate={subscription?.owned?.startDate}
          />
        </div>
      </div>
    </div>
  );
};

export default SubscriptionMoneyCooperation;
