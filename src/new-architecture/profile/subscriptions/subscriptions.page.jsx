/* eslint-disable react/jsx-no-useless-fragment */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-shadow */
/* eslint-disable camelcase */
/* eslint-disable sonarjs/no-duplicate-string */
// eslint-disable-next-line import/no-unresolved
import 'swiper/css';
// eslint-disable-next-line import/no-unresolved
import 'swiper/css/pagination';

import { BlocksRenderer } from '@strapi/blocks-react-renderer';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
// eslint-disable-next-line import/no-unresolved
import { Pagination } from 'swiper/modules';
// eslint-disable-next-line import/no-unresolved
import { Swiper, SwiperSlide } from 'swiper/react';

import { Button, TruncatedText } from '../../../components';
import { px } from '../../../constants/Px';
import { request } from '../../../helpers/api/request';
import { authActiveIdSelector, authActiveType } from '../../../selectors/auth';
import { BackButton, CardInformation } from '../../shared';
import { useProfile } from '../hooks';
import { SubscriptionCard } from './components/subscription-card';
import { SubscriptionMoneyCooperation } from './components/subscription-money-cooperation';
import { SubscriptionPercentCooperation } from './components/subscription-percent-cooperation';
import { subscriptionsInfoKeys } from './constants/subscriptions';

export const SubscriptionsPage = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef(null);
  const { pathname } = useLocation();
  const [isOpened, setIsOpened] = useState(false);

  const activeType = useSelector(authActiveType);
  const activeId = useSelector(authActiveIdSelector);

  console.log('ACTIVE TYPE', activeType, activeId);

  const {
    data: { subscriptions },
  } = useProfile();

  const [fieldsArray, setFieldsArray] = useState([]);
  const [initialFieldsArray, setInitialFieldsArray] = useState([]);

  const fields = useMemo(
    () => fieldsArray?.[activeIndex],
    [JSON.stringify(fieldsArray), activeIndex],
  );

  const initialFields = useMemo(
    () => initialFieldsArray?.[activeIndex],
    [JSON.stringify(initialFieldsArray), activeIndex],
  );

  const setFields = useCallback(
    value =>
      setFieldsArray(prevFieldsArray => {
        const newFieldsArray = [...prevFieldsArray];
        newFieldsArray[activeIndex] = { ...prevFieldsArray[activeIndex], ...value };
        return newFieldsArray;
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [activeIndex],
  );

  const setInitialFields = useCallback(
    value =>
      setInitialFieldsArray(prevFieldsArray => {
        const newFieldsArray = [...prevFieldsArray];
        newFieldsArray[activeIndex] = { ...prevFieldsArray[activeIndex], ...value };
        return newFieldsArray;
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [activeIndex],
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const subscription = useMemo(() => subscriptions?.[activeIndex], [activeIndex, subscriptions]);

  const {
    title,
    type,
    default_status,
    premium_status,
    individual_account_fee,
    checking_account_fee,
  } = subscription || {};

  useEffect(() => {
    if (subscriptions) {
      const value = subscriptions?.map(s => {
        const fee =
          s?.owned?.feeType === 'INDIVIDUAL' ? s?.individual_account_fee : s?.checking_account_fee;

        const status =
          s?.type === 'PERCENTAGE'
            ? `${
                (s?.owned?.cooperationType === 'PREMIUM' ? s.premium_status : s.default_status) +
                fee
              }%`
            : s?.status;

        return {
          cooperation:
            s?.type === 'PERCENTAGE'
              ? s?.owned?.cooperationType === 'PREMIUM'
                ? 'Премиум'
                : 'Классика'
              : s?.owned?.cooperationType === 'TWELVE'
                ? '12 месяцев'
                : s?.owned?.cooperationType === 'SIX'
                  ? '6 месяцев'
                  : s?.owned?.cooperationType === 'THREE'
                    ? '3 месяца'
                    : '1 месяц',
          paymentMethod:
            s?.type === 'PERCENTAGE'
              ? s?.owned?.feeType === 'INDIVIDUAL'
                ? 'Физическому лицу'
                : 'На р/сч. организации'
              : s?.owned?.feeType === 'AUTO'
                ? 'Автоматически'
                : 'Самостоятельно',
          paymentVariant:
            s?.owned?.paymentType === 'ONCE_A_MONTH'
              ? '1 раз в месяц'
              : s?.owned?.paymentType === 'TWICE_A_MONTH'
                ? '2 раза в месяц'
                : 'Еженедельно',
          status,
        };
      });
      setFieldsArray(value);
      setInitialFieldsArray(value);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(subscriptions)]);

  useEffect(() => {
    if (!!fields?.paymentMethod && !!fields?.cooperation) {
      const fee =
        fields?.paymentMethod === 'Физическому лицу'
          ? subscription?.individual_account_fee
          : subscription?.checking_account_fee;

      const status =
        subscription?.type === 'PERCENTAGE'
          ? `${
              (fields?.cooperation === 'Премиум'
                ? subscription.premium_status
                : subscription.default_status) + fee
            }%`
          : subscription?.status;

      setFields({
        status,
      });
    }
  }, [fields?.paymentMethod, fields?.cooperation, subscription]);

  const handleSubscribe = async () => {
    console.log('$$$ subscribe', fields);

    const payload = {
      cooperationType:
        fields?.cooperation === 'Классика'
          ? 'CLASSIC'
          : fields?.cooperation === 'Премиум'
            ? 'PREMIUM'
            : fields?.cooperation === '1 месяц'
              ? 'ONE'
              : fields?.cooperation === '3 месяца'
                ? 'THREE'
                : fields?.cooperation === '6 месяцев'
                  ? 'SIX'
                  : fields?.cooperation === '12 месяцев'
                    ? 'TWELVE'
                    : null,
      feeType:
        fields?.paymentMethod === 'Физическому лицу'
          ? 'INDIVIDUAL'
          : fields?.paymentMethod === 'На р/сч. организации'
            ? 'CHECKING'
            : null,
      paymentType:
        fields?.paymentMethod === 'Самостоятельно'
          ? 'INDEPENDENTLY'
          : fields?.paymentMethod === 'Автоматически'
            ? 'AUTO'
            : fields?.paymentVariant === 'Еженедельно'
              ? 'WEEKLY'
              : fields?.paymentVariant === '2 раза в месяц'
                ? 'TWICE_A_MONTH'
                : fields?.paymentVariant === '1 раз в месяц'
                  ? 'ONCE_A_MONTH'
                  : null,
      subStatus: null,
      statusType: null,
      subscriptionId: subscription.id,
      eventId: activeType === 'object' ? 1573 : null,
      guideId: activeType === 'guide' ? activeId : null,
      competitionId: activeType === 'competition' ? activeId : null,
    };

    console.log('PAYLOAD', payload);

    const { data: response } = await request({
      url: `owned-subscriptions/create-sub`,
      method: 'POST',
      data: payload,
    });

    console.log('RESPONSE', response);

    window.open(response?.payment_link, '_blank').focus();
  };

  console.log('$$$ status', fieldsArray);
  console.log('$$$ subscription', subscriptions);

  const cardInformationData = useMemo(
    () => [
      {
        id: 1,
        title: { label: 'Имя подписки' },
        value: title,
      },
      {
        id: 2,
        title: { label: 'Статус подписки' },
        value: <span className="text-[#F70303]">{fields?.status}</span>,
      },
      {
        id: 3,
        title: { label: 'Сотрудничество' },
        value: fields?.cooperation,
      },
    ],
    [title, fields?.status, fields?.cooperation],
  );

  const cardInformationBottomData = useMemo(
    () => [
      {
        id: subscriptionsInfoKeys.cooperation,
        title: { label: 'Условия подписки' },
        text:
          type === 'PERCENTAGE' ? (
            <SubscriptionPercentCooperation
              data={[
                {
                  title: 'Сотрудничество',
                  description:
                    'Взаимодействие с сайтом Бронируй и Играй. Условия и Правила. Стоимость и варианты',
                  onChange: cooperation => setFields({ cooperation }),
                  value: fields?.cooperation,
                  radioItems: [
                    {
                      title: 'Классика',
                      description:
                        'Полное подключение с заполнением форм,  гарантиии техническая поддержка',
                      warningText: `Стоимость - ${default_status} % от поступлений`,
                      value: 'Классика',
                      link: 'test',
                      checked: true,
                    },
                    {
                      title: 'Премиум',
                      description:
                        'Классика + собственный виртуальный ассистент для работы с клиентами',
                      warningText: `Стоимость - ${premium_status} % от поступлений`,
                      value: 'Премиум',
                      link: 'test',
                    },
                  ],
                },
                {
                  title: 'Способы оплат',
                  description:
                    'Периодичность переводов на мой счет не позднее пяти календарных дней с начала нового периода',
                  onChange: paymentMethod => setFields({ paymentMethod }),
                  value: fields?.paymentMethod,
                  radioItems: [
                    {
                      title: 'На р/сч. организации',
                      description: 'По договору с ИП, ООО, АО, …',
                      warningText: `Плюс - ${checking_account_fee} %`,
                      value: 'На р/сч. организации',
                    },
                    {
                      title: 'Физическому лицу',
                      description: 'Перевод через СБП, счет карты текущий счет, …',
                      warningText: `Плюс - ${individual_account_fee} %`,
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
                  onChange: paymentVariant => setFields({ paymentVariant }),
                  value: fields?.paymentVariant,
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
                      title: '1 раз в месяц',
                      value: '1 раз в месяц',
                    },
                  ],
                },
              ]}
            />
          ) : (
            <>
              {subscription && (
                <SubscriptionMoneyCooperation
                  subscription={subscription}
                  fields={fields}
                  setFields={setFields}
                />
              )}
            </>
          ),
      },
    ],
    [fields, setFields],
  );

  console.log('FIELDS', fields);
  console.log('SUBSCRIPTIONS', subscriptions);

  const unchanged = useMemo(
    () => JSON.stringify(fields) === JSON.stringify(initialFields),
    [fields, initialFields],
  );

  console.log('UNCHANGED', unchanged);

  return (
    <div className="global-container">
      <BackButton onClick={() => window.history.back()} />
      <p
        style={{
          fontSize: px(32),
          lineHeight: px(32),
          paddingTop: px(26),
          paddingBottom: px(5),
        }}
        className="text-center font-light"
      >
        Подписки
        <br /> и возможности
      </p>
      <TruncatedText
        data={{
          textBefore: 'Виртуальные карты лояльности для постоянных гостей. Является...',
          textAfter:
            'Виртуальные карты лояльности для постоянных гостей. Является Виртуальные карты лояльности для постоянных гостей. Является Виртуальные карты лояльности для постоянных гостей. Является',
          lines: 2,
        }}
        style={{
          paddingLeft: px(27),
          paddingRight: px(27),
          marginBottom: px(16),
        }}
      />

      {subscription && (
        <>
          <div
            className="w-full"
            style={{
              marginBottom: px(20),
            }}
          >
            <Swiper
              className="home_page-heroadd"
              slidesPerView={1.1852}
              spaceBetween={10}
              cards
              onRealIndexChange={element => setActiveIndex(element.activeIndex)}
              centeredSlides
              modules={[Pagination]}
              pagination={{ clickable: true }}
              style={{ height: px(218) }}
            >
              {subscriptions.map((item, index) => (
                <SwiperSlide key={item.id} style={{ width: '80%' }}>
                  <SubscriptionCard
                    onClick={() => {
                      scrollRef?.current?.scrollIntoView?.({ behavior: 'smooth' });
                      setIsOpened(true);
                    }}
                    {...item}
                    status={fieldsArray[index]?.status}
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
          <div
            className=" footer__dropdowns"
            style={{
              background: 'white',
            }}
          >
            <CardInformation data={cardInformationData} />
            <div className="w-full" ref={scrollRef}>
              <CardInformation
                index={activeIndex}
                handleComponentClick={() => setIsOpened(!isOpened)}
                data={cardInformationBottomData}
                dropDown
              />
              <CardInformation
                dropDown
                data={[
                  {
                    id: 'Соглашение',
                    title: { label: 'Соглашение' },
                    text: <BlocksRenderer content={subscription?.agreement ?? []} />,
                  },
                ]}
              />
            </div>
          </div>
          <div style={{ padding: `${px(15)} ${px(15)}` }}>
            <Button
              onClick={handleSubscribe}
              className="w-full"
              height={60}
              borderRadius={0}
              marginTop={20}
              marginBottom={20}
              bgColor="#0A84FE"
              color="#ffffff"
              disabled={!!subscription?.owned && unchanged}
            >
              {type === 'RUBLE' ? 'Оплатить' : 'Подтвердить'}
            </Button>
          </div>
        </>
      )}
    </div>
  );
};

export default SubscriptionsPage;
