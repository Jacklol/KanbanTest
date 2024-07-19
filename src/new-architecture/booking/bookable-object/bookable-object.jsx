import bgGreen from '@assets/images/bg-green-black.jpg';
import { px } from '@utils';
import { format } from 'date-fns';
import ru from 'date-fns/locale/ru';
import React, { useEffect, useLayoutEffect, useMemo, useState } from 'react';
import QRCode from 'react-qr-code';
import { useDispatch } from 'react-redux';
import { useLocation, useNavigate } from 'react-router';
import { Link } from 'react-router-dom';

import { setObjectReservation } from '../../../actions/booking';
import { CustomAlert } from '../../../components';
import { TypesIcon } from '../../../types/TypesIcon';
import { CircleButton, Icon, ScrollButtonsContainer } from '../../shared';
import { CartTypeRu, CategoryTypes, TarifsTypes } from '../constants/types';
import { useBooking } from '../hooks';
import { Header } from '../shared/header';

const TIME_FORMAT = 'HH:mm';
const DATE_FORMAT = 'EEE, dd MMM';

export const BookableObject = () => {
  const { pathname } = useLocation();
  const [showTimerAlert, setShowTimerAlert] = useState(false);
  const [showTimerFullAlert, setShowTimerFullAlert] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    setData: setBooking,
    data: {
      locations,
      object,
      ticketId,
      previewObjectData,
      dataForReservation,
      reservationFromId,
      user,
    },
  } = useBooking();

  const isUserOwnerObject = useMemo(() => object?.createdById === user?.id, [user, object]);

  useLayoutEffect(() => {
    if (previewObjectData) {
      localStorage.setItem('preview_object_data', JSON.stringify(previewObjectData));
      localStorage.setItem('data_for_reservation', JSON.stringify(dataForReservation));
    }
  }, [previewObjectData]);

  useLayoutEffect(() => {
    if (!previewObjectData) {
      setBooking({
        previewObjectData: JSON.parse(localStorage.getItem('preview_object_data')),
        dataForReservation: JSON.parse(localStorage.getItem('data_for_reservation')),
      });
    }
  }, [locations]);

  const handleOnClickShare = async () => {
    if (navigator?.share) {
      try {
        await navigator.share({
          title: 'Booking Fishing',
          text: 'Забронированный обьект',
          url: `booking/${object?.id}/ticket/${ticketId}`,
        });
      } catch (error) {
        console.error(error);
      }
    }
  };

  const dataBookable = useMemo(() => {
    let data = {};

    if (!previewObjectData && !ticketId && !reservationFromId) {
      data = {};
      return;
    }

    const getFormatedTime = date => format(date, TIME_FORMAT);

    const getFormatedDate = date => {
      const formattedDate = format(new Date(date), DATE_FORMAT, {
        locale: ru,
      });
      const parts = formattedDate.split(' ');
      const firstWord = parts[0].slice(0, 2).charAt(0).toUpperCase() + parts[0].slice(1, 2);
      const secondWord = parts[1];
      const thirdWord = parts[2].replace('.', '');
      return `${firstWord}, ${secondWord} ${thirdWord}`;
    };

    if (ticketId && !previewObjectData && reservationFromId) {
      const {
        sections,
        endDate,
        startDate,
        cost,
        id,
        user: userObjectData,
        priceRate,
        prePayCost,
        clubCard,
        guestsCount,
        helpersCount,
        postPayCost,
        economy,
        prePayPercent,
      } = reservationFromId ?? {};

      data = {
        name: object?.name ?? '-',
        address: `${object?.EventContact?.country},
        ${object?.EventContact?.district},
        ${object?.EventContact?.region},
        ${object?.EventContact?.street},
        ${object?.EventContact?.town}`,
        locationName: sections[0]?.location?.name ?? '-',
        sectorName: {
          title: 'Сектор',
          value: sections[0].number ?? '-',
          color: '#39CA1C',
        },
        dateStart: {
          title: 'РЕГИСТРАЦИЯ ЗАЕЗДА',
          value: getFormatedDate(startDate) ?? '-',
          timeValue: getFormatedTime(startDate) ?? '-',
        },
        dateEnd: {
          title: 'РЕГИСТРАЦИЯ ОТЪЕЗДА',
          value: getFormatedDate(endDate) ?? '-',
          timeValue: getFormatedTime(endDate) ?? '-',
        },
        type: {
          title: 'КАТЕГОРИЯ',
          value: CategoryTypes[sections[0]?.location?.type] ?? '-',
          color: 'white',
        },
        coast: { title: 'СТОИМОСТЬ (₽)', value: cost ?? '-', color: 'white' },
        economy: {
          title: 'ЭКОНОМИЯ (₽)',
          value: economy ?? '-',
          color: 'white',
        },
        paymentForReservation: {
          title: 'К ОПЛАТЕ ДЛЯ БРОНИ (₽)',
          value: prePayCost ?? '-',
        },
        rateType: {
          title: 'ТАРИФ',
          value: TarifsTypes[priceRate?.type] ?? '-',
          color: 'white',
        },
        saleType: {
          title: 'СКИДКА',
          value: CartTypeRu[clubCard?.cardType] ?? '-',
          color: 'white',
        },
        prepayment: {
          title: 'ПРЕДОПЛАТА',
          value: `${prePayPercent}%` ?? '-',
        },
        paymentAfterCheckIn: {
          title: 'К ОПЛАТЕ ПОСЛЕ ЗАЕЗДА (₽)',
          value: postPayCost ?? '-',
        },
        surcharge: {
          title: 'ДОПЛАТА',
          value: `${100 - Number(sections[0]?.section_allowance?.prepayment.replaceAll('%', '') ?? 0)} %`,
        },
        reservationNumber: { title: 'НОМЕР БРОНИ / E-ticket', value: id || '-' },
        userName: {
          title: 'ВЛАДЕЛЕЦ БИЛЕТА',
          value: userObjectData?.name,
        },
        cabinetId: { title: 'ID КАБИНЕТА ВЛАДЕЛЕЦ БИЛЕТА', value: object?.createdById ?? '-' },
        people: { title: 'ГОСТЕЙ', value: `${guestsCount} + ${helpersCount}` ?? '-' },
        // TODO: some data from server in ticketId
        paymentDate: { title: 'ВРЕМЯ ОПЛАТЫ', value: ticketId || '-' },
        paymentType: { title: 'СПОСОБ ОПЛАТЫ', value: 'Электронный платеж' },
        // TODO: some data from server in ticketId
        checkNumber: { title: 'ФИСКАЛЬНЫЙ ПРИЗНАК ДОКУМЕНТА', value: ticketId || '-' },
      };
    }

    if (!ticketId && previewObjectData) {
      const {
        sections,
        endDate,
        startDate,
        cost,
        id,
        user: userObjectData,
        priceRate,
        prePayCost,
        clubCard,
        guestsCount,
        helpersCount,
        postPayCost,
        economy,
        prePayPercent,
      } = previewObjectData ?? {};

      data = {
        name: object?.name ?? '-',
        address: `${object?.EventContact?.country},
        ${object?.EventContact?.district},
        ${object?.EventContact?.region},
        ${object?.EventContact?.street},
        ${object?.EventContact?.town}`,
        locationName: sections[0]?.location?.name ?? '-',
        sectorName: {
          title: 'Сектор',
          value: sections[0].number ?? '-',
          color: '#39CA1C',
        },
        dateStart: {
          title: 'РЕГИСТРАЦИЯ ЗАЕЗДА',
          value: getFormatedDate(startDate) ?? '-',
          timeValue: getFormatedTime(startDate) ?? '-',
        },
        dateEnd: {
          title: 'РЕГИСТРАЦИЯ ОТЪЕЗДА',
          value: getFormatedDate(endDate) ?? '-',
          timeValue: getFormatedTime(endDate) ?? '-',
        },
        type: {
          title: 'КАТЕГОРИЯ',
          value: CategoryTypes[sections[0]?.location?.type] ?? '-',
          color: 'white',
        },
        coast: { title: 'СТОИМОСТЬ (₽)', value: cost ?? '-', color: 'white' },
        economy: {
          title: 'ЭКОНОМИЯ (₽)',
          value: economy ?? '-',
          color: 'white',
        },
        paymentForReservation: {
          title: 'К ОПЛАТЕ ДЛЯ БРОНИ (₽)',
          value: prePayCost ?? '-',
        },
        rateType: {
          title: 'ТАРИФ',
          value: TarifsTypes[priceRate?.type] ?? '-',
          color: 'white',
        },
        saleType: { title: 'СКИДКА', value: CartTypeRu[clubCard?.cardType] ?? '-', color: 'white' },
        prepayment: {
          title: 'ПРЕДОПЛАТА',
          value: `${prePayPercent}%` ?? '-',
        },
        paymentAfterCheckIn: {
          title: 'К ОПЛАТЕ ПОСЛЕ ЗАЕЗДА (₽)',
          value: postPayCost ?? '-',
        },
        surcharge: {
          title: 'ДОПЛАТА',
          value: `${100 - Number(sections[0]?.section_allowance?.prepayment.replaceAll('%', '') ?? 0)} %`,
        },
        reservationNumber: { title: 'НОМЕР БРОНИ / E-ticket', value: id || '-' },
        userName: {
          title: 'ВЛАДЕЛЕЦ БИЛЕТА',
          value: userObjectData?.name,
        },
        cabinetId: { title: 'ID КАБИНЕТА ВЛАДЕЛЕЦ БИЛЕТА', value: object?.createdById ?? '-' },
        people: { title: 'ГОСТЕЙ', value: `${guestsCount} + ${helpersCount}` ?? '-' },
        // TODO: some data from server in ticketId
        paymentDate: { title: 'ВРЕМЯ ОПЛАТЫ', value: ticketId || '-' },
        paymentType: { title: 'СПОСОБ ОПЛАТЫ', value: 'Электронный платеж' },
        // TODO: some data from server in ticketId
        checkNumber: { title: 'ФИСКАЛЬНЫЙ ПРИЗНАК ДОКУМЕНТА', value: ticketId || '-' },
      };
    }

    return data;
  }, [previewObjectData, reservationFromId]);

  const dataPaymentBack = useMemo(
    // TODO: send Data Form server about payment back
    () => ({
      isPaymentBack: false,
      generalTitle: 'Возврат прихода',
      ticketNumber: { title: 'НОМЕР БРОНИ / E-ticket', value: '0000768' },
      dateCancel: {
        title: 'РЕГИСТРАЦИЯ ОТМЕНЫ ЗАЕЗДА',
        valueDate: 'Чт, 08 авг',
        valueTime: '19:23',
      },
      cancellationReason: { title: 'ПРИЧИНА ОТМЕНЫ', value: 'ОТКАЗ / ОТМЕНА' },
      retentionRariff: {
        title: 'ТАРИФ УДЕРЖАНИЕ',
        value: 'День в День / 48 ч. / 7 сут. / Стандарт -',
      },
      retentionRate: { title: '% УДЕРЖАНИЯ', value: '100 / 50 / 20 / 3' },
      retentionSumm: { title: 'СУММА УДЕРЖАНИЯ (₽)', value: '1000' },
      forPayment: { title: 'К ОПЛАТЕ (₽)', value: '2500' },
      objectOwnerName: { title: 'ПЛАТЕЛЬЩИК', value: 'ООО РАБОТАЕМ' },
      userName: { title: 'ПОЛУЧАТЕЛЬ', value: 'ИЛЬЯ МУРОМЕЦ' },
      cabinetId: { title: 'ID КАБИНЕТА ПОЛУЧАТЕЛЯ', value: '7579086' },
      cartNumber: { title: '№ КАРТЫ', value: '-' },
      accountNumber: { title: '№ СЧЕТА', value: '-' },
      paymentDate: { title: '№ СЧЕТА', value: '08.08.2022 20:12' },
      paymentType: { title: 'СПОСОБ ОПЛАТЫ', value: 'Электронный платеж' },
      checkNumber: { title: 'ФИСКАЛЬНЫЙ ПРИЗНАК ДОКУМЕНТА', value: '1324333189' },
    }),
    [],
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    const currentTime = new Date();

    const createdAt = new Date(previewObjectData?.createdAt);

    if (currentTime - createdAt < 20_000 && previewObjectData?.status === 'PENDING') {
      // CHANGE 480_000 AFTER TEST
      setTimeout(() => setShowTimerAlert(true), createdAt - currentTime + 20_000);
    }
    if (currentTime - createdAt < 30_000 && previewObjectData?.status === 'PENDING') {
      // CHANGE 900_000 AFTER TEST
      setTimeout(() => setShowTimerFullAlert(true), createdAt - currentTime + 30_000);
    }
  }, []);

  return (
    <main style={{ background: 'none' }}>
      <div
        style={{
          position: 'fixed',
          top: 0,
          width: px(320),
          height: '100%',
          backgroundImage: `url(${bgGreen})`,
          backgroundRepeat: 'no-repeat',
          backgroundSize: '100dvh',
          zIndex: -1,
        }}
      />
      <Header topMargin={0} topPadding={10} showLeftBackButton={false} showHeaderTitle />
      <div
        className="flex flex-col items-center"
        style={{
          paddingTop: px(14),
          paddingRight: px(15),
          paddingLeft: px(15),
        }}
      >
        <button
          className="flex items-center justify-center"
          type="button"
          style={{
            width: px(50),
            height: px(50),
          }}
        >
          <Icon
            type={TypesIcon.INFOCURSIVE}
            width={px(15.84)}
            height={px(23.92)}
            viewBox="0 0 15.84 23.92"
          />
        </button>
        <h3
          className="font-light"
          style={{
            color: 'white',
            fontSize: px(20),
            marginBottom: px(7),
          }}
        >
          {dataBookable?.name}
        </h3>
        <p
          className="text-center font-light"
          style={{
            color: 'white',
            maxWidth: px(282),
            fontSize: px(10),
            lineHeight: px(12),
            marginBottom: px(14),
          }}
        >
          {dataBookable?.address}
        </p>
        <h3
          className="font-light"
          style={{
            color: 'white',
            fontSize: px(15),
            lineHeight: px(18),
            marginBottom: px(10),
          }}
        >
          {dataBookable?.locationName}
        </h3>
        <p
          className="text-center font-normal"
          style={{
            color: '#39CA1C',
            fontSize: px(15),
            marginBottom: px(10),
          }}
        >
          {`${dataBookable?.sectorName?.title}  ${dataBookable?.sectorName?.value}`}
        </p>
        <div
          className="flex w-full flex-row justify-between"
          style={{
            marginBottom: px(11),
          }}
        >
          <div className="flex flex-col">
            <h4
              className="font-light opacity-50"
              style={{
                color: 'white',
                fontSize: px(10),
                lineHeight: px(12),
              }}
            >
              {dataBookable?.dateStart?.title}
            </h4>
            <div
              className="flex flex-row"
              style={{
                height: px(15),
              }}
            >
              <p
                className="font-light"
                style={{
                  fontSize: px(15),
                  color: 'white',
                  lineHeight: px(18),
                }}
              >
                {dataBookable?.dateStart?.value}
              </p>
              <p
                className="font-light opacity-50"
                style={{
                  lineHeight: px(21),
                  fontSize: px(10),
                  color: 'white',
                }}
              >
                {'\u00A0c\u00A0'}
              </p>
              <p
                className="font-light"
                style={{
                  fontSize: px(15),
                  lineHeight: px(18),
                  color: 'white',
                }}
              >
                {dataBookable?.dateStart?.timeValue}
              </p>
            </div>
          </div>
          <div className="flex flex-col items-end">
            <h4
              className="font-light opacity-50"
              style={{
                color: 'white',
                fontSize: px(10),
                lineHeight: px(12),
              }}
            >
              {dataBookable?.dateEnd?.title}
            </h4>
            <div
              className="flex flex-row"
              style={{
                height: px(15),
              }}
            >
              <p
                className="font-light"
                style={{
                  fontSize: px(15),
                  color: 'white',
                  lineHeight: px(18),
                }}
              >
                {dataBookable?.dateEnd?.value}
              </p>
              <p
                className="font-light opacity-50"
                style={{
                  lineHeight: px(21),
                  fontSize: px(10),
                  color: 'white',
                }}
              >
                {'\u00A0до\u00A0'}
              </p>
              <p
                className="font-light"
                style={{
                  fontSize: px(15),
                  lineHeight: px(18),
                  color: 'white',
                }}
              >
                {dataBookable?.dateEnd?.timeValue}
              </p>
            </div>
          </div>
        </div>
        <div
          className="flex flex-row justify-between"
          style={{
            alignSelf: 'normal',
          }}
        >
          <div className="flex flex-col">
            {[dataBookable?.type, dataBookable?.coast, dataBookable?.economy].map(el => (
              <div
                key={el?.title ?? Math.random()}
                style={{
                  marginBottom: px(13),
                }}
              >
                <h4
                  className="font-light opacity-50"
                  style={{
                    color: 'white',
                    fontSize: px(10),
                    lineHeight: px(12),
                  }}
                >
                  {el?.title}
                </h4>
                <p
                  className="font-light"
                  style={{
                    fontSize: px(15),
                    lineHeight: px(18),
                    color: el?.color,
                  }}
                >
                  {el?.value}
                </p>
              </div>
            ))}
          </div>
          <div
            className="flex items-center justify-center"
            style={{
              width: px(118),
              height: px(118),
              padding: px(5),
              backgroundColor: ticketId ? 'white' : 'none',
            }}
          >
            {ticketId && (
              <QRCode
                value={`${import.meta.env.VITE_REACT_APP_SITE_URL}/booking/${object?.id}/ticket/${ticketId}`}
              />
            )}
          </div>

          <div
            className="flex flex-col"
            style={{
              marginTop: px(45),
            }}
          >
            {[dataBookable?.rateType, dataBookable?.saleType].map(el => (
              <div
                key={el?.title ?? Math.random()}
                style={{
                  marginBottom: px(13),
                }}
              >
                <h4
                  className="text-right font-light opacity-50"
                  style={{
                    color: 'white',
                    fontSize: px(10),
                    lineHeight: px(12),
                  }}
                >
                  {el?.title}
                </h4>
                <p
                  className="text-right font-light"
                  style={{
                    fontSize: px(15),
                    lineHeight: px(18),
                    color: el?.color,
                  }}
                >
                  {el?.value}
                </p>
              </div>
            ))}
          </div>
        </div>
        <div
          className="flex w-full flex-row justify-between"
          style={{
            marginBottom: px(13),
          }}
        >
          <div className="flex flex-col">
            <h4
              className=" opacity-50"
              style={{
                color: 'white',
                fontSize: px(10),
                lineHeight: px(12),
              }}
            >
              {dataBookable?.paymentForReservation?.title}
            </h4>
            <p
              className="font-light"
              style={{
                fontSize: px(15),
                lineHeight: px(18),
                color: '#39CA1C',
              }}
            >
              {dataBookable?.paymentForReservation?.value}
            </p>
          </div>
          <div className="flex flex-col">
            <h4
              className="font-light opacity-50"
              style={{
                color: 'white',
                fontSize: px(10),
                lineHeight: px(12),
              }}
            >
              {dataBookable?.prepayment?.title}
            </h4>
            <p
              className="text-right font-light"
              style={{
                fontSize: px(15),
                lineHeight: px(18),
                color: 'white',
              }}
            >
              {dataBookable?.prepayment?.value}
            </p>
          </div>
        </div>
        <div
          className="flex w-full flex-row justify-between"
          style={{
            marginBottom: px(13),
          }}
        >
          <div className="flex flex-col">
            <h4
              className=" opacity-50"
              style={{
                color: 'white',
                fontSize: px(10),
                lineHeight: px(12),
              }}
            >
              {dataBookable?.paymentAfterCheckIn?.title}
            </h4>
            <p
              className="font-light"
              style={{
                fontSize: px(15),
                lineHeight: px(18),
                color: 'white',
              }}
            >
              {dataBookable?.paymentAfterCheckIn?.value}
            </p>
          </div>
          <div className="flex flex-col">
            <h4
              className="font-light opacity-50"
              style={{
                color: 'white',
                fontSize: px(10),
                lineHeight: px(12),
              }}
            >
              {dataBookable?.surcharge?.title}
            </h4>
            <p
              className="text-right font-light"
              style={{
                fontSize: px(15),
                lineHeight: px(18),
                color: 'white',
              }}
            >
              {dataBookable?.surcharge?.value}
            </p>
          </div>
        </div>
        <div className="flex w-full flex-col">
          {[
            dataBookable?.reservationNumber,
            dataBookable?.userName,
            dataBookable?.cabinetId,
            dataBookable?.people,
            dataBookable?.paymentDate,
            dataBookable?.paymentType,
            dataBookable?.checkNumber,
          ].map(el => (
            <div
              key={el?.label ?? Math.random()}
              style={{
                marginBottom: px(13),
              }}
            >
              <h4
                className="opacity-50"
                style={{
                  color: 'white',
                  fontSize: px(10),
                  lineHeight: px(12),
                }}
              >
                {el?.title}
              </h4>
              <p
                className="font-light"
                style={{
                  fontSize: px(15),
                  lineHeight: px(18),
                  color: 'white',
                }}
              >
                {el?.value}
              </p>
            </div>
          ))}
        </div>
        <div
          style={{
            paddingBottom: px(61),
          }}
        >
          <h4
            className="font-normal"
            style={{
              fontSize: px(10),
              marginBottom: px(5),
              color: '#FF0A0A',
            }}
          >
            ВНИМАНИЕ !
          </h4>
          <p
            className="font-light"
            style={{
              color: 'white',
              fontSize: px(15),
              lineHeight: px(18),
            }}
          >
            Мобильный электронный билет можно отправить на печать и предъявить его сотруднику
            Объекта при заезде. Приложите экран мобильного устройства с QR-кодом-билета к
            считывателю (это может быть мобильное устройство сотрудника объекта с программными
            возможностями). <br />
            Соблюдайте{' '}
            <Link
              className="font-light"
              style={{
                color: '#0A84FE',
                fontSize: px(15),
                lineHeight: px(18),
              }}
              to={`/booking/${object?.id}/terms-and-conditions`}
            >
              Правила и Условия
            </Link>{' '}
            нахождения на объекте. На некоторых объектах Билет не подлежит передачи со всеми его
            правами третьим лицам. Билет не подлежит обмену. Билет привязан к Брони, которую вы
            можете отменить, согласно{' '}
            <Link
              className="font-light"
              style={{
                color: '#0A84FE',
                fontSize: px(15),
                lineHeight: px(18),
              }}
              to={`/booking/${object?.id}/access-reservation`}
            >
              Условиям
            </Link>
            . Деньги после отмены бронирования поступят на тот же счет, с которого были списаны,
            автоматически в течении 7 дней.
          </p>
        </div>

        {dataPaymentBack.isPaymentBack && (
          <div className="flex w-full flex-col">
            <h3
              className="font-light opacity-50"
              style={{
                fontSize: px(32),
                color: 'white',
              }}
            >
              {dataPaymentBack.generalTitle}
            </h3>

            <div>
              <div
                className="flex flex-col"
                style={{
                  marginBottom: px(13),
                }}
              >
                <h4
                  className="text-left font-light opacity-50"
                  style={{
                    color: 'white',
                    fontSize: px(10),
                    lineHeight: px(12),
                  }}
                >
                  {dataPaymentBack.ticketNumber.title}
                </h4>
                <p
                  className="font-light"
                  style={{
                    fontSize: px(15),
                    lineHeight: px(18),
                    color: 'white',
                  }}
                >
                  {dataPaymentBack.ticketNumber.value}
                </p>
              </div>
              <div
                className="flex flex-col"
                style={{
                  marginBottom: px(13),
                }}
              >
                <h4
                  className="font-light opacity-50"
                  style={{
                    color: 'white',
                    fontSize: px(10),
                    lineHeight: px(12),
                  }}
                >
                  {dataPaymentBack?.dateCancel?.title}
                </h4>
                <div
                  className="flex flex-row"
                  style={{
                    height: px(15),
                  }}
                >
                  <p
                    className="font-light"
                    style={{
                      fontSize: px(15),
                      color: 'white',
                      lineHeight: px(18),
                    }}
                  >
                    {dataPaymentBack?.dateCancel?.valueDate}
                  </p>
                  <p
                    className="font-light opacity-50"
                    style={{
                      lineHeight: px(21),
                      fontSize: px(10),
                      color: 'white',
                    }}
                  >
                    {'\u00A0в\u00A0'}
                  </p>
                  <p
                    className="font-light"
                    style={{
                      fontSize: px(15),
                      lineHeight: px(18),
                      color: 'white',
                    }}
                  >
                    {dataPaymentBack?.dateCancel.valueTime}
                  </p>
                </div>
              </div>
              <div className="flex w-full flex-col">
                {[
                  dataPaymentBack.cancellationReason,
                  dataPaymentBack.retentionRariff,
                  dataPaymentBack.retentionRate,
                  dataPaymentBack.retentionSumm,
                  dataPaymentBack.forPayment,
                  dataPaymentBack.objectOwnerName,
                  dataPaymentBack.userName,
                  dataPaymentBack.userName,
                  dataPaymentBack.cabinetId,
                  dataPaymentBack.cartNumber,
                  dataPaymentBack.accountNumber,
                  dataPaymentBack.paymentDate,
                  dataPaymentBack.paymentType,
                  dataPaymentBack.checkNumber,
                ].map(el => (
                  <div
                    key={el?.label ?? Math.random()}
                    style={{
                      marginBottom: px(13),
                    }}
                  >
                    <h4
                      className="opacity-50"
                      style={{
                        color: 'white',
                        fontSize: px(10),
                        lineHeight: px(12),
                      }}
                    >
                      {el?.title}
                    </h4>
                    <p
                      className="font-light"
                      style={{
                        fontSize: px(15),
                        lineHeight: px(18),
                        color: 'white',
                      }}
                    >
                      {el?.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
      <ScrollButtonsContainer>
        {ticketId ? (
          <CircleButton
            icon={{
              type: TypesIcon.SEND,
              viewBox: '0 0 23 28.5',
              width: px(23),
              height: px(28.5),
            }}
            onClick={handleOnClickShare}
          />
        ) : (
          <CircleButton
            icon={{
              type: TypesIcon.RUBICON,
              viewBox: '0 0 16 32',
              width: px(16),
              height: px(32),
            }}
            onClick={() => {
              dispatch(setObjectReservation(dataForReservation))
                .then(responce => {
                  const {
                    payload: { data },
                  } = responce ?? {};

                  if (data) {
                    if (!isUserOwnerObject) {
                      window.location.href = data?.paymentLink;
                    }

                    if (isUserOwnerObject) {
                      navigate(`/booking/${object?.id}/bookable-object/ticket/${data?.id}`);
                    }
                  }
                })
                .catch(error => console.error(error));
            }}
          />
        )}
        <CircleButton
          icon={{
            type: TypesIcon.EYEICONBLUE,
            viewBox: '0 0 26.47 16.87',
            width: px(26.47),
            height: px(16.87),
          }}
          onClick={() => {
            navigate(`/object/${object?.id}`);
          }}
        />
      </ScrollButtonsContainer>
      {showTimerAlert && (
        <CustomAlert
          onClickButtonSubmit={() => setShowTimerAlert(false)}
          timerAlert
          title=""
          single
          buttonRightText="Ок"
        />
      )}
      {showTimerFullAlert && (
        <CustomAlert
          onClickButtonSubmit={() => setShowTimerFullAlert(false)}
          title="Время отведённое на бронирование истекло. Попробуйте еще раз"
          single
          buttonRightText="Ок"
        />
      )}
    </main>
  );
};
