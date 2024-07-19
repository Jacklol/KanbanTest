/* eslint-disable no-unsafe-optional-chaining */
/* eslint-disable react/jsx-no-useless-fragment */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-shadow */
/* eslint-disable camelcase */
/* eslint-disable sonarjs/no-duplicate-string */
// eslint-disable-next-line import/no-unresolved
import 'swiper/css';
// eslint-disable-next-line import/no-unresolved
import 'swiper/css/pagination';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
// eslint-disable-next-line import/no-unresolved
import { Pagination } from 'swiper/modules';
// eslint-disable-next-line import/no-unresolved
import { Swiper, SwiperSlide } from 'swiper/react';

import { Button, TruncatedText } from '../../../components';
import { px } from '../../../constants/Px';
import { request } from '../../../helpers/api/request';
import { authActiveIdSelector, authActiveType } from '../../../selectors/auth';
import { BackButton, CardInformation, Popup } from '../../shared';
import { parseMarkdown } from '../../utils';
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
  const navigate = useNavigate();
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();
  const [fetchLoading, setFetchLoading] = useState(false);
  const [showRules, setShowRules] = useState(false);

  const activeType = useSelector(authActiveType);
  const activeId = useSelector(authActiveIdSelector);

  console.log('ACTIVE TYPE', activeType, activeId);

  const {
    data: { subscriptions: defaultSubscriptions, loading, object },
    updateFunction: updateProfile,
  } = useProfile();

  console.log('OBJECT', object);

  const subscriptions = useMemo(
    () =>
      defaultSubscriptions?.filter(
        ({ type }) =>
          type ===
          (activeType === 'object' || activeType === 'administeredObject'
            ? 'OBJECT_SUB'
            : activeType === 'guide' || activeType === 'administeredGuide'
              ? 'GUIDE_SUB'
              : activeType === 'competition' || activeType === 'administeredCompetition'
                ? 'COMPETITION_SUB'
                : null),
      ),
    [JSON.stringify(defaultSubscriptions)],
  );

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

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const subscription = useMemo(() => subscriptions?.[activeIndex], [activeIndex, subscriptions]);

  const {
    title,
    type,
    defaultStatus,
    premiumStatus,
    individualAccountFee,
    checkingAccountFee,
    agreement,
  } = subscription || {};

  useEffect(() => {
    if (subscriptions) {
      const value = subscriptions?.map(s => {
        const fee =
          s?.owned?.feeType === 'INDIVIDUAL' ? s?.individualAccountFee : s?.checkingAccountFee;

        const status =
          s?.type === 'OBJECT_SUB'
            ? `${
                (s?.owned?.cooperationType === 'PREMIUM' ? s.premiumStatus : s.defaultStatus) + fee
              }%`
            : s?.status;

        return {
          cooperation:
            s?.type === 'OBJECT_SUB'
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
            s?.type === 'OBJECT_SUB'
              ? s?.owned?.feeType === 'INDIVIDUAL'
                ? 'Физическому лицу'
                : 'На р/сч. организации'
              : s?.owned?.paymentType === 'AUTO'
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
          ? subscription?.individualAccountFee
          : subscription?.checkingAccountFee;

      const status =
        subscription?.type === 'OBJECT_SUB'
          ? `${
              (fields?.cooperation === 'Премиум'
                ? subscription.premiumStatus
                : subscription.defaultStatus) + fee
            }%`
          : subscription?.status;

      setFields({
        status,
      });
    }
  }, [fields?.paymentMethod, fields?.cooperation, subscription]);

  const handleSubscribe = async () => {
    try {
      setFetchLoading(true);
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
        feeType: fields?.paymentMethod === 'Физическому лицу' ? 'INDIVIDUAL' : 'CHECKING',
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
        subscription: subscription.type,
        entityType:
          activeType === 'object'
            ? 'OBJECT'
            : activeType === 'guide'
              ? 'GUIDE'
              : activeType === 'competition'
                ? 'COMPETITION'
                : null,
        entityId: activeId,
      };

      console.log('PAYLOAD', payload);

      const { data: response } = await request({
        url: `subscriptions/subscribe`,
        method: 'POST',
        data: payload,
      }).catch(error => {
        if (error?.data?.message === 'Cannot upgrade to a smaller or same subscription') {
          setShowErrorModal(true);
          setFetchLoading(false);
        } else throw error;
      });

      console.log('RESPONSE', response);

      if (response?.payment_link) window.location.href = response?.payment_link;

      await updateProfile();
      setFetchLoading(false);
    } catch (error) {
      setFetchLoading(false);
      console.log('ERROR', error);
    }
  };

  const calculatedStatus = useMemo(() => {
    if (type === 'OBJECT_SUB') {
      return fields?.status;
    }

    if (!fields || !subscription?.rates) {
      return 0;
    }

    const multiplied =
      fields.status *
      (fields.cooperation === '1 месяц'
        ? 1
        : fields.cooperation === '3 месяца'
          ? 3
          : fields.cooperation === '6 месяцев'
            ? 6
            : fields.cooperation === '12 месяцев'
              ? 12
              : 0);

    return (
      multiplied -
      (subscription.rates[
        fields.cooperation === '1 месяц'
          ? 0
          : fields.cooperation === '3 месяца'
            ? 1
            : fields.cooperation === '6 месяцев'
              ? 2
              : fields.cooperation === '12 месяцев'
                ? 3
                : 0
      ].persantage /
        100) *
        multiplied
    );
  }, [fields, subscription?.rates]);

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
        value: (
          <span className="text-[#F70303]">{calculatedStatus === 0 ? 1 : calculatedStatus}</span>
        ),
      },
      {
        id: 3,
        title: { label: 'Сотрудничество' },
        value: fields?.cooperation,
      },
    ],
    [title, fields?.status, fields?.cooperation],
  );

  const openRules = e => {
    e.preventDefault();
    window.scrollTo(0, 0);
    setShowRules(true);
  };

  const cardInformationBottomData = useMemo(
    () => [
      {
        id: subscriptionsInfoKeys.cooperation,
        title: { label: 'Условия подписки' },
        text:
          type === 'OBJECT_SUB' ? (
            <SubscriptionPercentCooperation
              subscription={subscription}
              data={[
                {
                  title: 'Сотрудничество',
                  description:
                    'Взаимодействие с платформой Бронируй Рыбалку. Условия и Правила. Стоимость и варианты',
                  onChange: cooperation => setFields({ cooperation }),
                  value: fields?.cooperation,
                  radioItems: [
                    {
                      title: 'Классика',
                      description:
                        'Полное подключение с заполнением форм,  гарантиии техническая поддержка',
                      warningText: `Стоимость - ${defaultStatus} % от поступлений`,
                      value: 'Классика',
                      link: 'test',
                      onClick: openRules,
                      checked: true,
                    },
                    {
                      title: 'Премиум',
                      description:
                        'Классика + собственный виртуальный ассистент для работы с клиентами',
                      warningText: `Стоимость - ${premiumStatus} % от поступлений`,
                      value: 'Премиум',
                      onClick: openRules,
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
                      warningText: `Плюс - ${checkingAccountFee} %`,
                      value: 'На р/сч. организации',
                    },
                    {
                      title: 'Физическому лицу',
                      description: 'Перевод через СБП, счет карты текущий счет, …',
                      warningText: `Плюс - ${individualAccountFee} %`,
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
                  onClick={openRules}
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

  useEffect(() => {
    // CHECKING
    if (searchParams.has('SignatureValue') && subscription?.owned) {
      setShowSuccessModal(true);
    }
    setSearchParams();
  }, [!!subscription?.owned]);

  return (
    <>
      {!showRules && (
        <div className="global-container">
          <BackButton
            onClick={() =>
              navigate(
                activeType === 'competition' || activeType === 'administeredCompetition'
                  ? '/user-competition'
                  : activeType === 'object' || activeType === 'administeredObject'
                    ? '/user-object'
                    : activeType === 'guide' || activeType === 'administeredGuide'
                      ? '/user-guide'
                      : '/profile',
              )
            }
          />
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
          <p
            style={{
              paddingLeft: px(26),
              paddingRight: px(26),
              marginBottom: px(16),
              fontSize: px(15),
              lineHeight: px(20),
              textAlign: 'center',
              fontWeight: 400,
            }}
          >
            Новый уровень и невероятный успех. Заявите о себе на весь мир
          </p>

          {subscription ? (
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
                    <SwiperSlide key={item.id || item.title} style={{ width: '80%' }}>
                      <SubscriptionCard
                        onClick={() => {
                          setIsOpened(true);
                          setTimeout(
                            () => scrollRef?.current?.scrollIntoView?.({ behavior: 'smooth' }),
                            100,
                          );
                        }}
                        {...item}
                        fields={{
                          ...fieldsArray[index],
                          status:
                            activeType === 'object' || activeType === 'administeredObject'
                              ? subscriptions?.[0]?.owned
                                ? subscriptions?.[0]?.owned?.cooperationType === 'PREMIUM'
                                  ? `${subscriptions?.[0]?.premiumStatus + (subscriptions?.[0]?.owned?.feeType === 'CHECKING' ? subscriptions?.[0]?.checkingAccountFee : subscriptions?.[0]?.individualAccountFee)} %`
                                  : `${subscriptions?.[0]?.defaultStatus + (subscriptions?.[0]?.owned?.feeType === 'CHECKING' ? subscriptions?.[0]?.checkingAccountFee : subscriptions?.[0]?.individualAccountFee)} %`
                                : fieldsArray[index]?.status
                              : subscriptions?.[0]?.owned
                                ? subscriptions?.[0]?.status
                                : fieldsArray[index]?.status,
                        }}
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
                    index={isOpened ? activeIndex : null}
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
                        text: (
                          <div
                            className="agreement"
                            dangerouslySetInnerHTML={parseMarkdown(agreement)}
                          />
                        ),
                      },
                    ]}
                  />
                </div>
              </div>
              <div style={{ padding: `${px(15)} ${px(15)}` }}>
                <Button
                  onClick={() => {
                    if (type === 'OBJECT_SUB') {
                      handleSubscribe().then(() => setShowSuccessModal(true));
                    } else {
                      setShowPaymentModal(true);
                    }
                  }}
                  className="w-full"
                  height={60}
                  borderRadius={0}
                  marginTop={20}
                  marginBottom={20}
                  bgColor="#0A84FE"
                  color="#ffffff"
                  disabled={
                    (!!subscription?.owned && unchanged) ||
                    fetchLoading ||
                    (type === 'OBJECT_SUB' && !subscription?.owned)
                  }
                >
                  {fetchLoading ? (
                    <span className="loader-btn" />
                  ) : type === 'OBJECT_SUB' ? (
                    'Подтвердить'
                  ) : subscription?.owned && unchanged ? (
                    'Оплачена и активна'
                  ) : (
                    'Оплатить'
                  )}
                </Button>
              </div>
              {showPaymentModal && (
                <Popup
                  onClose={() => setShowPaymentModal(false)}
                  onSubmit={() => {
                    handleSubscribe();
                    setShowPaymentModal(false);
                  }}
                  data={{
                    title: 'Период и условия установлены. Перейти к оплате?',
                    buttonLeftText: 'Нет',
                    buttonRightText: 'Да',
                    blueRight: true,
                  }}
                />
              )}
              {showSuccessModal && (
                <Popup
                  onClose={() => {
                    window.scrollTo(0, 0);
                    setShowSuccessModal(false);
                  }}
                  onSubmit={() => {
                    window.scrollTo(0, 0);
                    setShowSuccessModal(false);
                  }}
                  data={{
                    single: true,
                    title: 'Подписка оформлена',
                    buttonLeftText: 'Ок',
                  }}
                />
              )}
              {showErrorModal && (
                <Popup
                  onClose={() => setShowErrorModal(false)}
                  onSubmit={() => setShowErrorModal(false)}
                  data={{
                    single: true,
                    title: 'У вас уже оформлена эта подписка',
                    buttonRightText: 'Ок',
                  }}
                />
              )}
            </>
          ) : (
            <p
              style={{
                marginTop: px(20),
              }}
              className="text-center font-normal opacity-50"
            >
              {loading ? 'Загрузка...' : 'Подписки не найдены'}
            </p>
          )}
        </div>
      )}
      {showRules && (
        <div className="global-container">
          <div className="scrollable-container max-h-full">
            <BackButton
              onClick={() => {
                window.scrollTo(0, 0);
                setShowRules(false);
              }}
              marker
            />
          </div>
          <main className="container">
            <div className="agreement terms-page">
              <h1 style={{ width: px(270) }}>Условия и Правила сотрудн…</h1>
              <p>Последнее обновление: 10/07/2024</p>
              <h2>Условия использования аккаунта Booking.fishing бизнес-партнерами:</h2>
              <p>
                Компания Booking.fishing может давать своим бизнес-партнерам доступ к
                пользовательским онлайн-аккаунтам, включая Экстранет и Партнерский центр для
                аффилиатов(далее «Сервисы Booking.fishing»). Физические лица с доступом к этим
                аккаунтам согласно прямому соглашению с Booking.fishing или от имени
                бизнес-партнеров Booking.fishing (далее «Основное соглашение») должны следовать
                данным Условиям использования.
              </p>
              <p>
                Вы соглашаетесь не использовать самостоятельно и не разрешать третьим сторонам
                использовать Сервисы Booking.fishing в целях, не оговоренных в Основном соглашении,
                и не:
              </p>
              <ul>
                <li>
                  <p>
                    Отправлять гостям нежелательные электронные письма коммерческой направленности
                  </p>
                </li>
                <li>
                  <p>Предоставлять недостоверные сведения, включая сокрытие своей личности</p>
                </li>
                <li>
                  <p>Загружать вирусы, вредоносные программы и коды</p>
                </li>
                <li>
                  <p>
                    Изменять, деактивировать или обходить любые процессы в системах Booking.fishing
                  </p>
                </li>
                <li>
                  <p>
                    Причинять вред, деактивировать, повреждать и/или перегружать системы
                    Booking.fishing
                  </p>
                </li>
                <li>
                  <p>Декомпилировать любые функции Booking.fishing</p>
                </li>
                <li>
                  <p>
                    Копировать и использовать в дальнейшем любые торговые знаки Booking.fishing за
                    исключением случаев, когда это четко оговорено с компанией Booking.fishing
                  </p>
                </li>
                <li>
                  <p>Раскрывать, делиться или продавать кому-либо любые данные для входа</p>
                </li>
                <li>
                  <p>
                    Предоставлять третьим сторонам доступ к системам Booking.fishing с коммерческой
                    или другой целью без четкого согласия Booking.fishing в письменной форме
                  </p>
                </li>
                <li>
                  <p>
                    Использовать Сервисы Booking.fishing в нарушение применимого законодательства, в
                    том числе законных прав других лиц. К этому относится загрузка контента,
                    нарушающего права интеллектуальной собственности третьих лиц
                  </p>
                </li>
              </ul>
              <p>
                О любой потере или неправомерном использовании данных для входа необходимо
                немедленно сообщить на адрес{' '}
                <a href="mailto:info@booking.fishing">info@booking.fishing</a>
              </p>
              <p>
                Несоблюдение данных Условий использования может привести к приостановке доступа к
                Сервисам Booking.fishing. Компания Booking.fishing оставляет за собой право
                предпринять дальнейшие юридические действия, включая прекращение соглашения,
                согласно соответствующему Основному соглашению.
              </p>
              <p>Booking.fishing</p>
            </div>
          </main>
        </div>
      )}
    </>
  );
};

export default SubscriptionsPage;
