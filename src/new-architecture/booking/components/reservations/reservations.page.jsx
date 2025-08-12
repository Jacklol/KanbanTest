import ad7Image from '@assets/images/ads/7.webp';
import { ClosePopupLine } from '@assets/svgs/close-popup-line';
import { COLORS } from '@colors';
import { Checkbox, DatePicker } from '@components';
import { selectionsDate } from '@constants/Component';
import { TypesIcon } from '@types/TypesIcon';
import { px } from '@utils';
import { areIntervalsOverlapping, getDate, getMonth, getYear } from 'date-fns';
import { toZonedTime } from 'date-fns-tz';
import { useCallback, useEffect, useLayoutEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import {
  LocationTypes,
  MonthTypes,
  PlaceTypes,
  ReservationStatus,
  ReservationStatusForMenu,
  ReservationStatusForMenuTranslate,
  ReservationsTypes,
} from '@/new-architecture/booking/constants/types';
import { useBooking } from '@/new-architecture/booking/hooks';
import { BlueBackground } from '@/new-architecture/booking/shared/blue-background';
import { Calendar } from '@/new-architecture/booking/shared/calendar';
import { Header } from '@/new-architecture/booking/shared/header';
import { IconMode } from '@/new-architecture/booking/shared/icon-mode';
import { ReservationList } from '@/new-architecture/booking/shared/reservation-list';
import { CircleButton, Dropdown, Icon, ScrollButtonsContainer } from '@/new-architecture/shared';
import { DraggableModal } from '@/new-architecture/shared/modal';

const SORT_TYPES = {
  TIME: { label: 'Сначала новые', value: 'time' },
  CONSISTENTLY: { label: 'Сначала старые', value: 'consistently' },
  DISCOUNTS: { label: 'Сначала акции', value: 'discounts' },
  FISHING: { label: 'Только рыбалка', value: 'fishing' },
  REST: { label: 'Только отдых', value: 'rest' },
  SERVICE: { label: 'Только услуги', value: 'service' },
};

const PAST_SORT_TYPE = {
  PENALTY: { label: 'Брони со штрафом', value: 'penalty' },
};

const DefaultDate = {
  year: getYear(new Date()).toString(),
  day: getDate(new Date()).toString(),
  month: MonthTypes[`0${(getMonth(new Date()) + 1).toString()}`],
};

function getLocation(country, town) {
  if (!country && !town) return '';
  return town ? country : `${country},  ${town}`;
}

function getSectorData(section) {
  if (!section) return {};
  return {
    ...section,
    place: section.place?.map(el => el.name),
    type: [...(section.place || []), ...(section.objects || [])]
      .map(el => PlaceTypes[typeof el === 'string' ? el : el?.name])
      .join(', '),
  };
}

const ISOToZonedTime = (date, timeZone) => {
  if (!date) return null;
  return timeZone ? toZonedTime(date, timeZone) : new Date(date);
};

function filterByReservationStatus(item, reservationStatus, today) {
  const { startDate, endDate, timeZone, status, type } = item;

  const zonedToday = ISOToZonedTime(today, timeZone);
  const zonedStartDate = ISOToZonedTime(startDate, timeZone);
  const zonedEndDate = ISOToZonedTime(endDate, timeZone);

  if (
    status === ReservationStatus.PENDING ||
    type === ReservationsTypes.PAUSE ||
    type === ReservationsTypes.SPORT
  ) {
    return false;
  }

  if (
    reservationStatus === ReservationStatusForMenu.CANCELLED ||
    reservationStatus === ReservationStatusForMenu.REJECTED
  ) {
    return status === ReservationStatus.CANCELLED || status === ReservationStatus.REJECTED;
  }

  if (reservationStatus === ReservationStatusForMenu.PAST) {
    return status === ReservationStatus.COMPLETE;
  }

  if (reservationStatus === ReservationStatusForMenu.UPCOMING) {
    return status === ReservationStatus.CONFIRMED && zonedStartDate > zonedToday;
  }

  if (reservationStatus === ReservationStatusForMenu.CURRENT) {
    return status === ReservationStatus.START;
  }

  return true;
}

function filterReservations(
  reservationsData,
  reservationStatus,
  dropdownValue,
  calendarData,
  today
) {
  return (
    reservationsData?.filter(item => {
      let isFound = filterByReservationStatus(item, reservationStatus, today);

      const { startDate, endDate, timeZone, sections, id } = item;

      const zonedStartDate = ISOToZonedTime(startDate, timeZone);
      const zonedEndDate = ISOToZonedTime(endDate, timeZone);
      const calendarStartDate = calendarData.startDate;
      const calendarEndDate = calendarData.endDate;

      if (dropdownValue && dropdownValue !== 'All') {
        isFound = isFound && sections?.[0]?.locationId === dropdownValue;
      }

      if (calendarStartDate && calendarEndDate && reservationStatus !== 'CURRENT') {
        isFound =
          isFound &&
          areIntervalsOverlapping(
            {
              start: calendarStartDate,
              end: calendarEndDate,
            },
            {
              start: zonedStartDate,
              end: zonedEndDate,
            }
          );
      }

      return isFound;
    }) || []
  );
}

function sortReservations(data, sortSelectedValue) {
  if (!data) return [];

  if (sortSelectedValue.value === PAST_SORT_TYPE.PENALTY.value) {
    return [...data].filter(value => value?.penalty).sort((a, b) => b.id - a.id);
  }

  if (sortSelectedValue.value === SORT_TYPES.FISHING.value)
    return [...data]
      .filter(value => value.sections?.[0]?.type === LocationTypes.FISHING)
      .sort((a, b) => b.id - a.id);

  if (sortSelectedValue.value === SORT_TYPES.REST.value)
    return [...data]
      .filter(value => value.sections?.[0]?.type === LocationTypes.REST)
      .sort((a, b) => b.id - a.id);

  if (sortSelectedValue.value === SORT_TYPES.SERVICE.value)
    return [...data]
      .filter(value => value.sections?.[0]?.type === LocationTypes.SERVICE)
      .sort((a, b) => b.id - a.id);

  return [...data].sort((a, b) => {
    if (sortSelectedValue.value === SORT_TYPES.TIME.value) {
      return b.id - a.id;
    }
    if (sortSelectedValue.value === SORT_TYPES.CONSISTENTLY.value) {
      return a.id - b.id;
    }
    if (sortSelectedValue.value === SORT_TYPES.DISCOUNTS.value) {
      const isPromotion = item => {
        const rateType = item.sections[0]?.priceRate?.type;
        const currentPromotionRates =
          item.sections[0]?.priceRate?.section_promotion ??
          item.sections[0]?.priceRate?.section_discount;
        const currentPromotion = currentPromotionRates?.rates.find(rate => rateType === rate.type);
        let currentTariff;
        let currentTariffValue;
        switch (true) {
          case currentPromotion?.isCaught: {
            currentTariff = 'isCaught';
            currentTariffValue = 'caughtValue';
            break;
          }
          case currentPromotion?.isHelp: {
            currentTariff = 'isHelp';
            currentTariffValue = 'helpValue';
            break;
          }
          case currentPromotion?.isWithNorm: {
            currentTariff = 'isWithNorm';
            currentTariffValue = 'withNormValue';
            break;
          }
          case currentPromotion?.isWithoutNorm: {
            currentTariff = 'isWithoutNorm';
            currentTariffValue = 'withoutNormValue';
            break;
          }
          default: {
            currentTariff = '';
            currentTariffValue = '';
          }
        }

        if (!currentPromotion) return false;

        const costDiscount =
          typeof currentPromotion.cost === 'string'
            ? Number.parseFloat(currentPromotion.cost) / 100
            : currentPromotion.cost || 0;

        const tariffDiscount =
          typeof currentPromotion.cost === 'string'
            ? Number.parseFloat(currentPromotion[currentTariffValue]) / 100
            : currentPromotion[currentTariffValue] || 0;

        return !(!currentTariff || tariffDiscount === 0 || costDiscount === 0);
      };

      const promoA = isPromotion(a);
      const promoB = isPromotion(b);
      if (promoA && !promoB) return -1;
      if (!promoA && promoB) return 1;
      return b.id - a.id;
    }

    return 0;
  });
}

function mapReservations(data) {
  return data?.map(item => {
    const { id, startDate, endDate, user, sections, timeZone } = item ?? {};
    const { name, surname, avatar, country, town } = user || {};
    const sector = getSectorData(sections?.[0]);
    sector.icon = (
      <IconMode iconHeight={28.63} width={30.3} colorIcon={COLORS.white} sector={sector} />
    );
    return {
      id,
      startDate: new Date(startDate),
      endDate: new Date(endDate),
      avatar: avatar?.url ? `${import.meta.env.VITE_REACT_APP_STATIC_URL}${avatar?.url}` : null,
      name: name || '',
      surname: surname || '',
      location: getLocation(country, town),
      sector,
      timeZone,
    };
  });
}

export const ReservationPages = () => {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);
  const {
    setData: setBooking,
    data: {
      reservationStatus,
      activeType,
      object,
      user,
      locations,
      reservations,
      objectReservations,
      groupedByPinReservations,
    },
  } = useBooking();

  const [calendarData, setCalendarData] = useState({
    startDate: null,
    endDate: null,
  });

  const [controller, setController] = useState(null);
  const [sortShow, setSortShow] = useState(false);
  const [isListReservationHorizontal, setIsListReservationHorizontal] = useState(false);
  const [showCalendarModal, setShowCalendarModal] = useState(false);
  const [statusDropdownValue, setStatusDropdownValue] = useState(reservationStatus);
  const [dropdownValue, setDropdownValue] = useState('All');
  const [sortSelectedValue, setSortSelectedValue] = useState(SORT_TYPES.TIME);
  const [showSearch, setShowSearch] = useState(false);
  const [pickerValueStart, setPickerValueStart] = useState(DefaultDate);
  const [pickerValueEnd, setPickerValueEnd] = useState(DefaultDate);
  const [dataPickerId, setDataPickerId] = useState(1);
  const [activeDropdown, setActiveDropdown] = useState(null);

  const isUserOwnerObject = object ? object?.createdById === user?.id : activeType;

  const navigate = useNavigate();
  const today = useMemo(() => new Date(), []);

  const isLoading = !groupedByPinReservations && !reservations && !objectReservations?.data;

  const onClickChair = useCallback(() => {
    if (object?.id !== undefined && object?.id !== null) {
      navigate(`/booking/${object?.id}/menu`);
    } else {
      navigate(`/booking/menu`);
    }
  }, [object?.id, navigate]);

  const getHeaderIcon = () => {
    switch (reservationStatus) {
      case ReservationStatusForMenu.UPCOMING: {
        return (
          <Icon
            type={TypesIcon.BOOKING_CHEARE_BLACK}
            viewBox="0 0 29.01 31.98"
            width={px(29.01)}
            height={px(31.98)}
            fill="black"
            color="black"
          />
        );
      }
      case ReservationStatusForMenu.CURRENT: {
        return (
          <div style={{ marginTop: px(-12) }}>
            <Icon
              type={TypesIcon.BOOKING_CHEARE_WT_MAN_BLACK}
              viewBox="0 0 34.17 43.98"
              width={px(34.17)}
              height={px(43.98)}
            />
          </div>
        );
      }
      case ReservationStatusForMenu.PAST: {
        return (
          <Icon
            type={TypesIcon.BOOKING_CHEARE_ROTATE_BLACK}
            viewBox="0 0 58 43"
            width={px(58)}
            height={px(43)}
          />
        );
      }
      case ReservationStatusForMenu.CANCELLED: {
        return (
          <Icon
            type={TypesIcon.BOOKING_PULSE_BLACK}
            viewBox="0 0 31.56 34.8"
            width={px(31.56)}
            height={px(34.8)}
          />
        );
      }
      default: {
        return null;
      }
    }
  };

  useLayoutEffect(() => {
    if (reservationStatus) {
      localStorage.setItem('reservation_status', reservationStatus);
    } else {
      setBooking({ reservationStatus: localStorage.getItem('reservation_status') });
      setStatusDropdownValue(localStorage.getItem('reservation_status'));
    }
  }, [reservationStatus, setBooking]);

  const locationsForDropdown = useMemo(() => {
    if (!locations) return [];
    const list = [...locations];
    list.push({ name: 'Все', id: 'All' });
    return list;
  }, [locations]);

  const formattedReservations = useMemo(() => {
    const dataSource =
      groupedByPinReservations || (isUserOwnerObject ? objectReservations?.data : reservations);

    const filtered = filterReservations(
      dataSource,
      reservationStatus,
      dropdownValue,
      calendarData,
      today
    );

    const sorted = sortReservations(filtered, sortSelectedValue);

    return mapReservations(sorted);
  }, [
    groupedByPinReservations,
    isUserOwnerObject,
    objectReservations?.data,
    reservations,
    reservationStatus,
    dropdownValue,
    calendarData,
    today,
    sortSelectedValue,
  ]);

  useEffect(() => {
    if (calendarData.startDate && calendarData.endDate) {
      const s =
        calendarData.startDate instanceof Date
          ? calendarData.startDate
          : new Date(calendarData.startDate);
      const e =
        calendarData.endDate instanceof Date
          ? calendarData.endDate
          : new Date(calendarData.endDate);
      setPickerValueStart({
        year: getYear(s).toString(),
        day: getDate(s).toString(),
        month: MonthTypes[`0${(getMonth(s) + 1).toString()}`],
      });
      setPickerValueEnd({
        year: getYear(e).toString(),
        day: getDate(e).toString(),
        month: MonthTypes[`0${(getMonth(e) + 1).toString()}`],
      });
    } else if (calendarData.startDate === null && calendarData.endDate === null) {
      setPickerValueStart(DefaultDate);
      setPickerValueEnd(DefaultDate);
    }
  }, [calendarData]);

  const renderCalendar = horizontal => (
    <Calendar
      autoScrollToToday
      noSelectionArc
      monthsBackward={
        [
          ReservationStatusForMenu.PAST,
          ReservationStatusForMenu.CANCELLED,
          ReservationStatusForMenu.REJECTED,
        ].includes(reservationStatus)
          ? 1
          : 0
      }
      isDisableSelection={reservationStatus === ReservationStatusForMenu.CURRENT}
      disableReservedDates={false}
      monthsUpForward={24}
      disablePreviousDates={false}
      value={
        reservationStatus === ReservationStatusForMenu.CURRENT
          ? { startDate: null, endDate: null }
          : calendarData
      }
      ownerView
      onController={setController}
      startTime={null}
      endTime={null}
      onChange={value => setCalendarData(value)}
      horizontal={horizontal}
      isUserReservationsPage
    />
  );

  return (
    <main style={{ background: 'none' }}>
      <BlueBackground />
      <Header
        topPadding={10}
        topMargin={0}
        showHeaderTitle
        headerTitleText={ReservationStatusForMenuTranslate[reservationStatus]}
        showLeftIconElement={<div>123</div>}
        leftChildElement={getHeaderIcon()}
        className="sticky top-0 z-10"
      />
      <div style={{ paddingRight: px(15), paddingLeft: px(15) }}>
        <div className="flex justify-between" style={{ paddingTop: px(14), marginBottom: px(14) }}>
          <button type="button" onClick={onClickChair}>
            <Icon
              type={TypesIcon.BOOKING_CHEARE_WT_TEXT}
              viewBox="0 0 29.1 33.31"
              width={px(29.1)}
              height={px(33.31)}
            />
          </button>
          <div className="flex justify-between" style={{ width: px(159) }}>
            <button type="button" className="opacity-50" onClick={() => setSortShow(!sortShow)}>
              <Icon
                type={TypesIcon.SORT}
                viewBox="0 0 24 23.61"
                width={px(24)}
                height={px(23.61)}
                color={COLORS.white}
                currentColor={COLORS.white}
              />
            </button>
            <button
              type="button"
              onClick={() => setIsListReservationHorizontal(!isListReservationHorizontal)}
            >
              {isListReservationHorizontal ? (
                <Icon
                  type={TypesIcon.HORISONTAL_WHITE_VERTICAL}
                  viewBox="0 0 8 30"
                  width={px(10)}
                  height={px(28)}
                  color={COLORS.white}
                  fill={COLORS.white}
                />
              ) : (
                <Icon
                  type={TypesIcon.HORISONTAL_WHITE}
                  viewBox="0 0 30 8"
                  width={px(28)}
                  height={px(10)}
                  color={COLORS.white}
                  fill={COLORS.white}
                />
              )}
            </button>
            <button type="button" onClick={() => navigate('/booking/menu')}>
              <Icon
                type={TypesIcon.BOOKING_CLOCK}
                viewBox="0 0 31 31"
                width={px(30)}
                height={px(30)}
              />
            </button>
          </div>
        </div>

        {!showCalendarModal && renderCalendar(true)}
        {!isLoading && formattedReservations?.length === 0 && (
          <p
            className="text-center"
            style={{
              opacity: 0.5,
              fontSize: px(15),
              color: COLORS.white,
              marginTop: px(29),
              marginBottom: px(17),
            }}
          >
            Ничего не найдено
          </p>
        )}
        {formattedReservations?.length <= 0 && (
          <section
            style={{ marginTop: px(121), marginRight: px(-15), marginLeft: px(-15) }}
            className="home__ad home__ad--2"
          >
            <div className="container">
              <Link to="/" target="_blank" className="pointer-events-none">
                <img src={ad7Image} className="home__ad-image" alt="home-ad-2" />
              </Link>
            </div>
          </section>
        )}
        <ReservationList
          reservations={formattedReservations}
          horizontal={isListReservationHorizontal}
          onReservationClick={reservation => {
            if (reservation.sector?.id)
              navigate(
                `/booking/${reservation?.sector?.location?.eventId}/reservation/${reservation?.id}`
              );
          }}
        />
      </div>

      {sortShow && (
        <DraggableModal
          isShowClosePopupLine={false}
          onClose={() => setSortShow(false)}
          isLine={false}
        >
          <div
            style={{
              height: '100vh',
              overflowY: 'auto',
              overscrollBehaviorY: 'contain',
              WebkitOverflowScrolling: 'auto',
            }}
          >
            <div>
              <BlueBackground />
              <Header
                headerTitleText="Бронирования"
                topMargin={0}
                topPadding={10}
                showCrossButton
                style={{
                  position: 'fixed',
                  top: 0,
                  width: '100%',
                  zIndex: 10_000,
                }}
                leftChildElement={
                  <Icon
                    type={TypesIcon.BOOKING_CHEARE_WT_TEXT_BLACK}
                    viewBox="0 0 29.1 33.31"
                    width={px(29.1)}
                    height={px(33.31)}
                    fill={COLORS.black}
                  />
                }
                showHeaderTitle
                showLeftIconElement
                showLeftBackButton={false}
                backHandler={() => setSortShow(false)}
              />
            </div>
            <div
              style={{
                paddingRight: px(15),
                paddingLeft: px(15),
                paddingTop: px(60),
                paddingBottom: px(20),
              }}
            >
              <div
                className="flex justify-center"
                style={{ marginTop: px(29), marginBottom: px(1) }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    marginRight: px(10),
                    opacity: 0.5,
                  }}
                >
                  <Icon
                    type={TypesIcon.SORT}
                    viewBox="0 0 24 23.61"
                    width={px(24)}
                    height={px(23.61)}
                    color={COLORS.white}
                    currentColor={COLORS.white}
                  />
                </div>
                <h4
                  style={{
                    fontSize: px(32),
                    lineHeight: px(32),
                    color: COLORS.white,
                    opacity: '50%',
                  }}
                >
                  Сортировка
                </h4>
              </div>
              {isUserOwnerObject && locations instanceof Object && (
                <div style={{ marginBottom: px(-9) }}>
                  <Dropdown
                    listStyle={{ zIndex: 2001 }}
                    onPointerDown={e => e.stopPropagation()}
                    open={activeDropdown === 'locations'}
                    setOpen={value => {
                      if (value) setActiveDropdown('locations');
                      else setActiveDropdown(null);
                    }}
                    light
                    items={locationsForDropdown?.map(({ name: label, id: value, isVisible }) => ({
                      label,
                      isVisible,
                      value,
                    }))}
                    value={dropdownValue}
                    onChange={setDropdownValue}
                  />
                </div>
              )}

              <div style={{ marginBottom: px(25) }}>
                <Dropdown
                  light
                  listStyle={{ zIndex: 2001 }}
                  onPointerDown={e => e.stopPropagation()}
                  open={activeDropdown === 'status'}
                  setOpen={value => {
                    if (value) setActiveDropdown('status');
                    else setActiveDropdown(null);
                  }}
                  items={Object.values(ReservationStatusForMenu)
                    .filter(status => status !== ReservationStatus.REJECTED)
                    ?.map(value => ({
                      label: ReservationStatusForMenuTranslate[value],
                      value,
                    }))}
                  value={statusDropdownValue}
                  onChange={value => {
                    setCalendarData({ startDate: null, endDate: null });
                    setBooking({ reservationStatus: value, groupedByPinReservations: undefined });
                    setStatusDropdownValue(value);
                  }}
                />
              </div>
              <div>
                {Object.values(
                  reservationStatus === ReservationStatusForMenu.PAST
                    ? Object.assign(SORT_TYPES, PAST_SORT_TYPE)
                    : SORT_TYPES
                ).map(item => (
                  <div
                    key={item.value}
                    className="flex flex-row items-center justify-between"
                    style={{ marginBottom: px(39), position: 'relative', zIndex: 2000 }}
                  >
                    <span
                      style={{
                        color: COLORS.white,
                        fontSize: px(20),
                        opacity: '50%',
                        fontWeight: 400,
                      }}
                    >
                      {item.label}
                    </span>
                    <div style={{ opacity: sortSelectedValue.value === item.value ? 1 : 0.5 }}>
                      <Checkbox
                        margin={1}
                        checked={sortSelectedValue.value === item.value}
                        value={item.value}
                        onChange={() => {
                          setSortSelectedValue(item);
                          setSortShow(false);
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </DraggableModal>
      )}

      {reservationStatus !== ReservationStatusForMenu.CURRENT && (
        <ScrollButtonsContainer>
          <CircleButton
            icon={{
              type: TypesIcon.CALENDAR,
              viewBox: '0 0 26.09 27.72',
              width: px(26.09),
              height: px(27.72),
            }}
            onClick={() => setShowCalendarModal(!showCalendarModal)}
          />
          <CircleButton
            icon={{
              type: TypesIcon.SEARCH,
              viewBox: '0 0 23.36 23.36',
              width: px(23.36),
              height: px(23.36),
            }}
            onClick={() => setShowSearch(true)}
          />
        </ScrollButtonsContainer>
      )}

      {showCalendarModal && (
        <DraggableModal
          isShowClosePopupLine={false}
          onClose={() => setShowCalendarModal(false)}
          isLine={false}
        >
          <ClosePopupLine
            style={{
              paddingTop: px(10),
              paddingBottom: px(0),
              height: px(0),
            }}
          />
          <Header
            backHandler={() => setShowCalendarModal(false)}
            headerTitleText="Календарь"
            topMargin={0}
            showHeaderTitle
            showLeftBackButton
            showCrossButton={false}
            rightChildElement={
              <button
                type="button"
                onClick={() => {
                  if (calendarData?.startDate) {
                    controller?.jumpToDate(new Date(calendarData.startDate));
                  } else {
                    controller?.jumpToDate(today);
                  }
                }}
                style={{ marginRight: px(-9) }}
              >
                <Icon
                  style={{ opacity: '50%' }}
                  type={TypesIcon.CALENDAR_202_NEXT}
                  width={px(45)}
                  height={px(45)}
                  viewBox="0 0 45 45"
                />
              </button>
            }
          />
          <BlueBackground />
          <div
            style={{
              paddingRight: px(15),
              paddingBottom: px(15),
              paddingLeft: px(15),
              paddingTop: px(22),
            }}
          >
            {renderCalendar(false)}
          </div>

          <ScrollButtonsContainer style={{ bottom: px(60) }}>
            <CircleButton
              icon={{
                type: TypesIcon.CONFITM_SREEN_SMALL_FOR_BUTTON,
                viewBox: '0 0 19.59 24.18',
                width: px(19.59),
                height: px(24.18),
              }}
              onClick={() => setShowCalendarModal(!showCalendarModal)}
            />
            <CircleButton
              icon={{
                type: TypesIcon.ROUNDED_RETURN,
                viewBox: '1 0 27.45 25.16',
                width: px(27.45),
                height: px(25.16),
              }}
              onClick={() => controller?.clear()}
            />
          </ScrollButtonsContainer>
        </DraggableModal>
      )}

      <DatePicker
        singleItem={false}
        title="Календарь. Период"
        show={showSearch}
        setShow={setShowSearch}
        data={selectionsDate}
        date={{
          start: pickerValueStart,
          end: pickerValueEnd,
        }}
        pickerValue={dataPickerId === 0 ? pickerValueStart : pickerValueEnd}
        setPickerValue={dataPickerId === 0 ? setPickerValueStart : setPickerValueEnd}
        buttonTitle="Применить"
        isDatePeriod
        id={dataPickerId}
        onSubmit={() => {
          const monthMap = {
            Январь: '1',
            Февраль: '2',
            Март: '3',
            Апрель: '4',
            Май: '5',
            Июнь: '6',
            Июль: '7',
            Август: '8',
            Сентябрь: '9',
            Октябрь: '10',
            Ноябрь: '11',
            Декабрь: '12',
          };

          const startYear = Number(pickerValueStart.year);
          const startMonth = Number(monthMap[pickerValueStart.month]) - 1;
          const startDay = Number(pickerValueStart.day);
          const endYear = Number(pickerValueEnd.year);
          const endMonth = Number(monthMap[pickerValueEnd.month]) - 1;
          const endDay = Number(pickerValueEnd.day);

          const startDate = new Date(startYear, startMonth, startDay);
          const endDate = new Date(endYear, endMonth, endDay);

          setCalendarData({
            startDate,
            endDate,
          });
        }}
        onClick={(e, index) => {
          setDataPickerId(index);
        }}
        isLine
      />
    </main>
  );
};

export default ReservationPages;
