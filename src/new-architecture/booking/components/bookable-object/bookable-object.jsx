import { setObjectReservation } from '@actions/booking';
import bgGreen from '@assets/images/bg-green-black.jpg';
import { COLORS } from '@colors';
import { CustomAlert, LoaderComponent } from '@components';
import { TypesIcon } from '@types/TypesIcon';
import { px } from '@utils';
import { format } from 'date-fns';
import { ru } from 'date-fns/locale';
import { format as formatWithTz, toZonedTime } from 'date-fns-tz';
import React, { useEffect, useMemo, useState } from 'react';
import QRCode from 'react-qr-code';
import { useDispatch } from 'react-redux';
import { useLocation, useNavigate } from 'react-router';
import { Link } from 'react-router-dom';

import { mapSectorToFields } from '@/new-architecture/profile/offers/helpers/sector.helpers';

import { CircleButton, Icon, ScrollButtonsContainer } from '../../../shared';
import { CategoryTypes, PlaceTypes, ReservationStatus, TarifsTypes } from '../../constants/types';
import { useBooking } from '../../hooks';
import { Header } from '../../shared/header';
import BookingCharacteristics from '../booking-characteristics';

const TIME_FORMAT = 'HH:mm';

export const BookableObject = () => {
  const { pathname, state: locationState } = useLocation();
  const [showTimerAlert, setShowTimerAlert] = useState(false);
  const [showTimerFullAlert, setShowTimerFullAlert] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    data: {
      object,
      ticketId,
      previewObjectData: previewObjectDataState,
      dataForReservation,
      reservationFromId,
      user,
      selectedSectorId,
      selectedLocationId,
      locations,
      loading: bookingLoading,
    },
    setData: setBooking,
  } = useBooking();

  const ISOToZonedTime = (date, tz) => {
    if (!date) return new Date();
    return tz ? toZonedTime(date, tz) : new Date(date);
  };

  const selectedLocation = locations?.find(location => location.id === selectedLocationId);

  const allowanceSectionGroup = selectedLocation?.allowanceSectionGroups.find(allowanceGroup =>
    selectedLocation.sections.some(
      section => section.sectionAllowanceGroupId === allowanceGroup.id,
    ),
  );

  const previewObjectDataLocation =
    locationState?.previewObjectData === undefined ? null : locationState?.previewObjectData;

  const previewObjectData =
    previewObjectDataState !== null && previewObjectDataState !== undefined
      ? previewObjectDataState
      : previewObjectDataLocation !== null && previewObjectDataLocation !== undefined
        ? previewObjectDataLocation
        : null;

  const reservationData =
    dataForReservation || JSON.parse(localStorage.getItem('dataForReservation')) || {};
  const reservationId =
    previewObjectDataState?.id || JSON.parse(localStorage.getItem('previewObjectDataId'));
  const resultReservationData = { ...reservationData, id: reservationId };

  const dataBookable = useMemo(() => {
    const getFormatedTime = (date, tz) => formatWithTz(date, TIME_FORMAT, { timeZone: tz });

    const getFormattedDate = (date, tz) => {
      const [day, dayNum, month] = formatWithTz(date, 'EEEEEE dd MMM', {
        locale: ru,
        timeZone: tz,
      }).split(' ');
      return `${day.charAt(0).toUpperCase()}${day.slice(1)}, ${dayNum} ${month}`;
    };
    let reservation;

    if (ticketId && !previewObjectData && reservationFromId) {
      reservation = reservationFromId;
    }

    if (!ticketId && previewObjectData) {
      reservation = previewObjectData;
    }

    let data = {};

    if (!previewObjectData && !ticketId && !reservationFromId) {
      data = {};
      return;
    }

    const {
      sections,
      endDate,
      startDate,
      cost,
      id,
      user: userObjectData,
      priceRate,
      prePayCost,
      guestsCount,
      helpersCount,
      postPayCost,
      paymentDate,
      timeZone,
      economy,

      discountPresentage,

      prePayPercent,
    } = reservation ?? {};

    const surcharge = prePayPercent ? 100 - prePayPercent : '-';

    const surchargeValue = surcharge ? `${surcharge}%` : '-';
    const prepayment = prePayPercent ? `${prePayPercent}%` : '-';
    const people = guestsCount ? `${guestsCount} + ${helpersCount}` : '-';

    const sectorConditions = [
      ...(sections[0]?.place?.map(item => item.name) || []),
      ...(sections[0]?.objects || []),
      ...(sections[0]?.services || []),
    ];

    const sectorTypes = sectorConditions.reduce(
      (acc, curr) =>
        acc +
        (PlaceTypes[curr]?.length > 0 ? `${acc.length > 0 ? ', ' : ''}${PlaceTypes[curr]}` : ''),
      '',
    );

    const { country, district, region, street, town } = object?.EventContact || {};

    const address = [country, district, region, street, town].filter(Boolean).join(', ');

    data = {
      name: object?.name ?? '-',
      address,
      locationName: sections[0]?.location?.name ?? '-',
      sectorName: {
        title: sections?.[0].type === 'SERVICE' ? '' : 'Сектор',
        value:
          `${sections?.[0].type === 'SERVICE' ? '' : sections[0].number}${sectorTypes?.length > 0 && sections?.[0].type !== 'SERVICE' ? ',' : ''} ${sections?.[0].type === 'SERVICE' ? sectorTypes.charAt(0).toUpperCase() + sectorTypes.slice(1) : sectorTypes}` ??
          '-',
        color: COLORS.greenStronglime,
      },
      dateStart: {
        title: 'РЕГИСТРАЦИЯ ЗАЕЗДА',
        value: getFormattedDate(startDate, timeZone) ?? '-',
        timeValue: getFormatedTime(startDate, timeZone) ?? '-',
      },
      dateEnd: {
        title: 'РЕГИСТРАЦИЯ ОТЪЕЗДА',
        value: getFormattedDate(endDate, timeZone) ?? '-',
        timeValue: getFormatedTime(endDate, timeZone) ?? '-',
      },
      type: {
        title: 'КАТЕГОРИЯ',
        value: CategoryTypes[sections[0]?.location?.type] ?? '-',
        color: 'white',
      },
      coast: { title: 'СТОИМОСТЬ (₽)', value: cost + (economy || 0) || '-', color: 'white' },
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
        title: 'ПЕРИОД',
        value: TarifsTypes[priceRate?.type] ?? '-',
        color: 'white',
      },
      saleType: {
        title: 'АКЦИЯ',
        value: discountPresentage || '-',
        color: 'white',
      },
      prepayment: {
        title: 'ПРЕДОПЛАТА',
        value: prepayment ?? '-',
      },
      paymentAfterCheckIn: {
        title: 'К ОПЛАТЕ ПОСЛЕ ЗАЕЗДА (₽)',
        value: postPayCost ?? '-',
      },
      surcharge: {
        title: 'ДОПЛАТА',
        value: surchargeValue ?? '-',
      },
      reservationNumber: { title: 'НОМЕР БРОНИ / E-ticket', value: id || '-' },
      userName: {
        title: 'ВЛАДЕЛЕЦ БИЛЕТА',
        value: `${userObjectData?.name?.toUpperCase()} ${userObjectData?.surname?.toUpperCase()}`,
      },
      cabinetId: {
        title: 'ID КАБИНЕТА ВЛАДЕЛЬЦА БИЛЕТА',
        value: userObjectData?.id ?? '-',
      },
      people: { title: 'ГОСТЕЙ', value: people ?? '-' },
      paymentDate: {
        title: 'ВРЕМЯ ОПЛАТЫ',
        value: format(ISOToZonedTime(paymentDate, timeZone), 'dd.MM.yyyy HH:mm'),
      },
      paymentType: { title: 'СПОСОБ ОПЛАТЫ', value: 'Электронный платеж' },
      // TODO: some data from server in ticketId
      checkNumber: { title: 'ФИСКАЛЬНЫЙ ПРИЗНАК ДОКУМЕНТА', value: '-' },
      locationType: sections[0]?.location?.type,
      priceRate,
      sector: sections?.[0] === undefined ? null : sections[0],
    };

    // eslint-disable-next-line consistent-return
    return data;
  }, [
    ticketId,
    previewObjectData,
    reservationFromId,
    object?.EventContact,
    object?.name,
    object?.createdById,
    allowanceSectionGroup?.discounts,
  ]);

  const currentSector = useMemo(() => {
    if (ticketId?.length > 0 && reservationFromId !== null && reservationFromId !== undefined) {
      const section = reservationFromId?.sections?.[0];
      const sectionId = section?.id;
      const locationId = section?.location?.id;

      if (Number.isInteger(sectionId) === false || Number.isInteger(locationId) === false) {
        return null;
      }

      return {
        ...mapSectorToFields(
          locations
            ?.find(location => location.id === locationId)
            ?.sections?.find(el => el.id === sectionId),
          locations,
          locationId,
        ),
        priceRate: dataBookable?.priceRate === undefined ? null : dataBookable?.priceRate,
      };
    }
    if (
      Array.isArray(locations) === false ||
      Number.isInteger(selectedSectorId) === false ||
      Number.isInteger(selectedLocationId) === false
    ) {
      return null;
    }
    return {
      ...mapSectorToFields(
        locations
          ?.find(location => location.id === selectedLocationId)
          ?.sections?.find(el => el.id === selectedSectorId),
        locations,
        selectedLocationId,
      ),
      priceRate: dataBookable?.priceRate === undefined ? null : dataBookable?.priceRate,
    };
  }, [
    ticketId,
    reservationFromId,
    selectedSectorId,
    locations,
    selectedLocationId,
    dataBookable?.priceRate,
  ]);

  const isUserOwnerObject = useMemo(() => object?.createdById === user?.id, [user, object]);

  const handleOnClickShare = async () => {
    if (navigator?.share instanceof Function) {
      try {
        await navigator.share({
          title: 'Booking Fishing',
          text: 'Забронированный обьект',
          url: `${ticketId}`,
        });
      } catch (error) {
        console.error(error);
      }
    }
  };

  const {
    id,
    status,
    user: bookedByUser,
    refundAmountPersentahe,
    prePayCost,
    returnAmount,
    retentionCost,
    paymentDate,
    timeZone,
    discountPresentage,
    clubCardName,
    clubCardEconomyAmount,
    promocodeName,
    promocodeEconomyAmount,
    pointsName,
    pointsEconomyAmount,
    sertificateName,
    sertificateEconomyAmount,
    bfCardName,
    bfCardEconomyAmount,
  } = reservationFromId || {};

  const getFormattedDate = date => {
    const [day, dayNum, month] = format(date, 'EEEEEE dd MMM', { locale: ru }).split(' ');
    return `${day.charAt(0).toUpperCase()}${day.slice(1)}, ${dayNum} ${month}`;
  };

  const valueDate = reservationFromId?.cancellationDate
    ? getFormattedDate(
        ISOToZonedTime(reservationFromId?.cancellationDate, reservationFromId?.timeZone),
      )
    : '-';

  const valueTime = reservationFromId?.cancellationDate
    ? format(
        ISOToZonedTime(reservationFromId?.cancellationDate, reservationFromId?.timeZone),
        'HH:mm',
      )
    : '-';

  const retentionRate = 100 - (refundAmountPersentahe?.replaceAll('%', '') ?? 0);

  const getRetentionRariff = () => {
    if (status === ReservationStatus.REJECTED) {
      return 'ОТКАЗ';
    }
    if (retentionRate === 5) {
      return `120 ч.`;
    }
    if (retentionRate === 25) {
      return `72 ч.`;
    }
    if (retentionRate === 50 || retentionRate === 0) {
      return `24 ч.`;
    }
    if (retentionRate === 100) {
      return `менее 24 ч.`;
    }
    return '-';
  };

  const dataPaymentBack = useMemo(
    // TODO: send Data Form server about payment back
    () => ({
      generalTitle: 'Возврат прихода',
      ticketNumber: { title: 'НОМЕР БРОНИ / E-ticket', value: id },
      dateCancel: {
        title: 'РЕГИСТРАЦИЯ ОТМЕНЫ ЗАЕЗДА',
        valueDate,
        valueTime,
      },
      cancellationReason: {
        title: 'ПРИЧИНА ОТМЕНЫ',
        value: status === ReservationStatus.REJECTED ? 'ОТКАЗ' : 'ОТМЕНА',
      },
      retentionRariff: {
        title: 'ТАРИФ УДЕРЖАНИЕ',
        value: getRetentionRariff(),
      },
      retentionRate: {
        title: '% УДЕРЖАНИЯ',
        value: retentionRate,
      },
      retentionSumm: { title: 'СУММА УДЕРЖАНИЯ (₽)', value: retentionCost ?? 0 },
      forPayment: { title: 'К ОПЛАТЕ (₽)', value: returnAmount },
      objectOwnerName: { title: 'ПЛАТЕЛЬЩИК', value: 'ООО РАБОТАЕМ' },
      userName: { title: 'ПОЛУЧАТЕЛЬ', value: `${bookedByUser?.name} ${bookedByUser?.surname}` },
      cabinetId: { title: 'ID КАБИНЕТА ПОЛУЧАТЕЛЯ', value: bookedByUser?.id },
      cartNumber: { title: '№ КАРТЫ', value: '-' },
      accountNumber: { title: '№ СЧЕТА', value: '-' },
      paymentDate: { title: 'Время оплаты', value: '-' },
      paymentType: { title: 'СПОСОБ ОПЛАТЫ', value: 'Электронный платеж' },
      checkNumber: { title: 'ФИСКАЛЬНЫЙ ПРИЗНАК ДОКУМЕНТА', value: '-' },
    }),
    [
      bookedByUser?.id,
      bookedByUser?.name,
      bookedByUser?.surname,
      id,
      prePayCost,
      retentionRate,
      returnAmount,
      status,
      valueDate,
      valueTime,
    ],
  );

  const economyArray = [
    { title: 'Карта', amount: clubCardEconomyAmount, name: clubCardName },
    { title: 'Промокод', amount: promocodeEconomyAmount, name: promocodeName },
    { title: 'Списание', amount: pointsEconomyAmount, name: pointsName },
    { title: 'Списания', amount: sertificateEconomyAmount, name: sertificateName },
    { title: 'Карта', amount: bfCardEconomyAmount, name: bfCardName },
  ];

  const bookIcon = useMemo(
    () =>
      isUserOwnerObject
        ? {
            type: TypesIcon.CHECK,
            viewBox: '0 0 19.59 24.806',
            width: px(19.59),
            height: px(24.806),
            currentColor: COLORS.blueVivid,
          }
        : {
            type: TypesIcon.RUB,
            viewBox: '0 0 24 24',
            width: px(24),
            height: px(24),
            currentColor: COLORS.blueVivid,
          },
    [isUserOwnerObject],
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    const sector = dataBookable?.sector;

    if (Number.isInteger(sector?.id) === true) {
      Promise.resolve().then(() => {
        setBooking(
          {
            selectedLocationId: sector?.location?.id,
            selectedSectorId: sector?.id,
          },
          0,
        );
        // used to comprehend react state race conditions
      }, 0);
    }
  }, [dataBookable?.sector, setBooking]);

  useEffect(() => {
    const currentTime = new Date();

    const createdAt = new Date(previewObjectData?.createdAt);

    if (
      currentTime - createdAt < 480_000 &&
      previewObjectData?.status === ReservationStatus.PENDING
    ) {
      setTimeout(() => setShowTimerAlert(true), createdAt - currentTime + 480_000);
    }
    if (
      currentTime - createdAt < 900_000 &&
      previewObjectData?.status === ReservationStatus.PENDING
    ) {
      setTimeout(() => setShowTimerFullAlert(true), createdAt - currentTime + 900_000);
    }
  }, []);

  const handlePayment = () => {
    if (isUserOwnerObject) {
      const ownerPaymentLink = localStorage.getItem('ownerPaymentLink');
      if (ownerPaymentLink) {
        navigate(ownerPaymentLink);
        return;
      }
    } else {
      const paymentLink = localStorage.getItem('paymentLink');
      if (paymentLink) {
        window.location.replace(paymentLink);
        return;
      }
    }

    dispatch(setObjectReservation(resultReservationData))
      .then(response => {
        const {
          payload: {
            data: { data },
          },
        } = response ?? {};

        if (data) {
          if (!isUserOwnerObject) {
            localStorage.setItem('paymentLink', data?.paymentLink);
            window.location.replace(data?.paymentLink);
          }

          if (isUserOwnerObject) {
            const ownerPaymentLink = `/booking/${object?.id}/ticket/${data?.id}`;
            localStorage.setItem('ownerPaymentLink', ownerPaymentLink);
            navigate(ownerPaymentLink);
          }
        }
      })
      .catch(error => console.error(error));
  };

  return bookingLoading === true ? (
    <LoaderComponent />
  ) : (
    <main style={{ background: 'none' }}>
      <div style={{ position: 'fixed', top: 0, width: px(320), zIndex: 20 }}>
        <Header
          topMargin={0}
          paddingBottom={5}
          topPadding={10}
          showLeftBackButton={false}
          showHeaderTitle
        />
      </div>

      <div
        className="flex flex-col items-center"
        style={{
          backgroundImage: `url(${bgGreen})`,
          backgroundRepeat: 'no-repeat',
          backgroundPosition: `center ${px(60)}`,
          backgroundColor: '#051218',
          backgroundSize: '100%',
          zIndex: 10,
          paddingTop: px(80),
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
            paddingRight: px(11),
            marginBottom: px(13),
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
          className="font-light "
          style={{
            textAlign: 'center',
            color: 'white',
            fontSize: px(20),
            lineHeight: px(20),
            marginBottom: px(9),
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
            marginBottom: px(15),
          }}
        >
          {dataBookable?.address}
        </p>
        <h3
          className="font-light"
          style={{
            color: 'white',
            fontSize: px(15),
            lineHeight: px(15),
            marginBottom: px(10),
          }}
        >
          {dataBookable?.locationName?.toUpperCase()}
        </h3>
        <p
          className="line-clamp-1 text-center font-normal"
          style={{
            color: '#39CA1C',
            fontSize: px(15),
            lineHeight: px(15),
            marginBottom: px(13),
          }}
        >
          {`${dataBookable?.sectorName?.title} ${dataBookable?.sectorName?.value}`}
        </p>
        <div
          className="flex w-full flex-row justify-between"
          style={{
            marginBottom: px(12),
          }}
        >
          <div className="flex flex-col">
            <h4
              className="font-light opacity-50"
              style={{
                color: 'white',
                fontSize: px(10),
                lineHeight: px(10),
                marginBottom: px(5),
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
                  height: px(15),
                  lineHeight: px(15),
                }}
              >
                {dataBookable?.dateStart?.value}
              </p>
              <p
                className="font-light opacity-50"
                style={{
                  lineHeight: px(10),
                  fontSize: px(10),
                  marginBottom: px(5),
                  color: 'white',
                }}
              >
                {'\u00A0\u00A0c\u00A0\u00A0'}
              </p>
              <p
                className="font-light"
                style={{
                  fontSize: px(15),
                  lineHeight: px(15),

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
                lineHeight: px(10),
                marginBottom: px(5),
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
                  marginBottom: px(13),
                  color: 'white',
                  height: px(15),
                  lineHeight: px(15),
                }}
              >
                {dataBookable?.dateEnd?.value}
              </p>
              <p
                className="font-light opacity-50"
                style={{
                  lineHeight: px(10),

                  marginBottom: px(5),
                  fontSize: px(10),
                  color: 'white',
                }}
              >
                {'\u00A0\u00A0до\u00A0\u00A0'}
              </p>
              <p
                className="font-light"
                style={{
                  fontSize: px(15),
                  marginBottom: px(13),
                  lineHeight: px(15),
                  height: px(15),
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
            gap: px(4),
          }}
        >
          <div className="flex flex-col" style={{ flex: 1 }}>
            {[dataBookable?.type, dataBookable?.coast, dataBookable?.economy].map(el => (
              <div key={el?.title ?? Math.random()}>
                <h4
                  className="font-light opacity-50"
                  style={{
                    color: 'white',
                    fontSize: px(10),
                    lineHeight: px(10),
                    marginBottom: px(5),
                  }}
                >
                  {el?.title}
                </h4>
                <p
                  className="font-light"
                  style={{
                    fontSize: px(15),
                    marginBottom: px(13),
                    lineHeight: px(15),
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
                value={`${import.meta.env.VITE_REACT_APP_SITE_URL}/booking/${object?.id}/ticket/${ticketId}?scanner=true`}
              />
            )}
          </div>

          <div
            className="flex flex-col"
            style={{
              marginTop: px(43),
              flex: 1,
            }}
          >
            {[dataBookable?.rateType, dataBookable?.saleType].map(el => (
              <div key={el?.title ?? Math.random()}>
                <h4
                  className="text-right font-light opacity-50"
                  style={{
                    color: 'white',
                    fontSize: px(10),
                    marginBottom: px(5),
                    lineHeight: px(10),
                  }}
                >
                  {el?.title}
                </h4>
                <p
                  className="text-right font-light"
                  style={{
                    fontSize: px(15),
                    marginBottom: px(13),
                    lineHeight: px(15),
                    color: el?.color,
                  }}
                >
                  {el?.value}
                </p>
              </div>
            ))}
          </div>
        </div>
        {economyArray.map(item => (
          <div
            key={item?.title}
            className="flex justify-between"
            style={{
              width: '100%',
            }}
          >
            {[
              { title: 'Экономия (₽)', value: item.amount, color: 'white' },
              { title: item?.title, value: item.name, color: 'white' },
            ]
              .filter(el => el.value && el.name)
              .map(el => (
                <div key={el?.title ?? Math.random()}>
                  <h4
                    className="text-right font-light opacity-50"
                    style={{
                      textTransform: 'uppercase',
                      color: 'white',
                      fontSize: px(10),
                      marginBottom: px(5),
                      lineHeight: px(10),
                    }}
                  >
                    {el?.title}
                  </h4>
                  <p
                    className="text-right font-light"
                    style={{
                      fontSize: px(15),
                      marginBottom: px(13),
                      lineHeight: px(15),
                      color: el?.color,
                    }}
                  >
                    {el?.value}
                  </p>
                </div>
              ))}
          </div>
        ))}

        <div className="flex w-full flex-row justify-between">
          <div className="flex flex-col">
            <h4
              className=" opacity-50"
              style={{
                color: 'white',
                fontSize: px(10),
                lineHeight: px(10),
                marginBottom: px(5),
              }}
            >
              {dataBookable?.paymentForReservation?.title}
            </h4>
            <p
              className="font-light"
              style={{
                fontSize: px(15),
                lineHeight: px(15),
                marginBottom: px(13),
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
                lineHeight: px(10),
                marginBottom: px(5),
              }}
            >
              {dataBookable?.prepayment?.title}
            </h4>
            <p
              className="text-right font-light"
              style={{
                fontSize: px(15),
                marginBottom: px(13),
                lineHeight: px(15),
                color: 'white',
              }}
            >
              {dataBookable?.prepayment?.value}
            </p>
          </div>
        </div>
        <div className="flex w-full flex-row justify-between">
          <div className="flex flex-col">
            <h4
              className=" opacity-50"
              style={{
                color: 'white',
                fontSize: px(10),
                lineHeight: px(10),
                marginBottom: px(5),
              }}
            >
              {dataBookable?.paymentAfterCheckIn?.title}
            </h4>
            <p
              className="font-light"
              style={{
                fontSize: px(15),
                lineHeight: px(15),
                marginBottom: px(13),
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
                marginBottom: px(5),
                lineHeight: px(10),
              }}
            >
              {dataBookable?.surcharge?.title}
            </h4>
            <p
              className="text-right font-light"
              style={{
                fontSize: px(15),
                marginBottom: px(13),
                lineHeight: px(15),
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
            <div key={el?.label ?? Math.random()}>
              <h4
                className="opacity-50"
                style={{
                  color: 'white',
                  fontSize: px(10),
                  marginBottom: px(5),
                  lineHeight: px(10),
                }}
              >
                {el?.title}
              </h4>
              <p
                className="font-light"
                style={{
                  fontSize: px(15),
                  marginBottom: px(13),
                  lineHeight: px(15),
                  color: 'white',
                  wordBreak: 'break-all',
                }}
              >
                {el?.value}
              </p>
            </div>
          ))}
        </div>
        <div>
          <h4
            className="font-normal"
            style={{
              fontSize: px(10),
              lineHeight: px(10),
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
                lineHeight: px(15),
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
              to="/terms-and-conditions"
            >
              Условиям
            </Link>
            . Деньги после отмены бронирования поступят на тот же счет, с которого были списаны,
            автоматически в течении 7 дней.
          </p>
        </div>

        {(reservationFromId?.status === ReservationStatus.REJECTED ||
          reservationFromId?.status === ReservationStatus.CANCELLED) && (
          <div className="flex w-full flex-col" style={{ paddingTop: px(61) }}>
            <h3
              className="font-light opacity-50"
              style={{
                fontSize: px(32),
                marginBottom: px(5),
                color: 'white',
              }}
            >
              {dataPaymentBack.generalTitle}
            </h3>

            <div>
              <div className="flex flex-col">
                <h4
                  className="text-left font-light opacity-50"
                  style={{
                    color: 'white',
                    fontSize: px(10),
                    marginBottom: px(5),
                    lineHeight: px(10),
                  }}
                >
                  {dataPaymentBack.ticketNumber.title}
                </h4>
                <p
                  className="font-light"
                  style={{
                    fontSize: px(15),
                    lineHeight: px(15),
                    marginBottom: px(13),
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
                    lineHeight: px(10),
                    marginBottom: px(5),
                  }}
                >
                  {dataPaymentBack?.dateCancel?.title}
                </h4>
                <div
                  className="flex flex-row"
                  style={{
                    alignItems: 'flex-end',
                    height: px(15),
                  }}
                >
                  <p
                    className="font-light"
                    style={{
                      fontSize: px(15),
                      color: 'white',
                      lineHeight: px(15),
                    }}
                  >
                    {dataPaymentBack?.dateCancel?.valueDate}
                  </p>
                  <p
                    className="font-light opacity-50"
                    style={{
                      lineHeight: px(10),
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
                      lineHeight: px(15),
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
                  dataPaymentBack.cabinetId,
                  dataPaymentBack.cartNumber,
                  dataPaymentBack.accountNumber,
                  dataPaymentBack.paymentDate,
                  dataPaymentBack.paymentType,
                  dataPaymentBack.checkNumber,
                ].map(el => (
                  <div key={el?.label ?? Math.random()}>
                    <h4
                      className="opacity-50"
                      style={{
                        color: 'white',
                        fontSize: px(10),
                        lineHeight: px(10),
                        marginBottom: px(5),
                      }}
                    >
                      {el?.title}
                    </h4>
                    <p
                      className="font-light"
                      style={{
                        fontSize: px(15),
                        lineHeight: px(15),
                        color: 'white',
                        marginBottom: px(13),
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
        {Number.isInteger(currentSector?.id) === true ? (
          <BookingCharacteristics
            reservation={reservationFromId ?? previewObjectData}
            photos={currentSector?.photos}
            schemas={currentSector?.schemas}
            locationType={dataBookable?.locationType}
            characteristics={currentSector}
          />
        ) : null}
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
          <CircleButton icon={bookIcon} onClick={handlePayment} />
        )}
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
          onClickButtonSubmit={() => {
            setShowTimerFullAlert(false);
            navigate(`/booking/${object?.id}/sector-selection`);
          }}
          title="Время отведённое на бронирование истекло. Попробуйте еще раз"
          single
          buttonRightText="Ок"
        />
      )}
    </main>
  );
};
