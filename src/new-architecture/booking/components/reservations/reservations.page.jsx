import React, { useCallback, useEffect, useLayoutEffect, useMemo, useState } from 'react';
import { useBooking } from '@/new-architecture/booking/hooks';
import { px } from '@utils';
import { Header } from '@/new-architecture/booking/shared/header';
import { CircleButton, Dropdown, Icon, ScrollButtonsContainer } from '@/new-architecture/shared';
import { ClosePopupLine } from '@assets/svgs/close-popup-line';
import { Checkbox, DatePicker } from '@components';
import TypesIcon from '@types/TypesIcon';
import { isArray } from 'lodash';
import { useNavigate } from 'react-router-dom';
import 'moment/locale/ru';
import {
  MonthTypes,
  PlaceTypes,
  ReservationStatus,
  ReservationStatusForMenu,
  ReservationStatusForMenuTranslate,
  ReservetionsTypes,
} from '@/new-architecture/booking/constants/types';
import { Calendar } from '@/new-architecture/booking/shared/calendar';
import { ReservationList } from '@/new-architecture/booking/shared/reservation-list';
import {
  AlcoveIcon,
  AwningIcon,
  BathIcon,
  CageIcon,
  CanopyIcon,
  CottageIcon,
  DinghyIcon,
  FishingRodIcon,
  FishMatIcon,
  FloatIcon,
  FreeZoneIcon,
  GrillIcon,
  HotelIcon,
  HouseIcon,
  IceIcon,
  InstructorIcon,
  LandingNetIcon,
  LureIcon,
  ShoreIcon,
  SpinningIcon,
} from '@/new-architecture/profile/offers/components/fishing-menu/components/sector/icons';
import { BoatIcon } from '@/new-architecture/profile/offers/components/fishing-menu/components/sector/icons/boat';
import { DraggableModal } from '@/new-architecture/shared/modal';
import bgBlue from '@assets/images/bg-blue.jpg';
import { selectionsDate } from '@constants/Component';
import moment from 'moment';
import 'moment/locale/ru';
import { format } from 'date-fns';

const wh100d = '100dvw 100dvh';

const SORT_TYPES = {
  TIME: { label: 'По времени', value: 'time' },
  CONSISTENTLY: { label: 'Последовательно', value: 'consistently' },
  DISCOUNTS: { label: 'Сначала акции', value: 'discounts' },
};

const DefaultDate = {
  year: moment().year().toString(),
  day: moment().day().toString(),
  month: MonthTypes[`0${(moment().month() + 1).toString()}`],
};

export const ReservationPages = () => {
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
    },
  } = useBooking();

  const [calendarData, setCalendarData] = useState({ startDate: null, endDate: null });
  const [controller, setController] = useState(null);
  const [sortShow, setSortShow] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [pickerValueStart, setPickerValueStart] = useState(DefaultDate);
  const [pickerValueEnd, setPickerValueEnd] = useState(DefaultDate);
  const [dataPickerId, setDataPickerId] = useState(1);
  const [showCalendarModal, setShowCalendarModal] = useState(false);
  const [dropdownValue, setDropdownValue] = useState('All');
  const [sortSelectedValue, setSortSelectedValue] = useState(SORT_TYPES.TIME);
  const [isListReservationHorisontal, setIsListReservationHorisontal] = useState(false);
  const isUserOwnerObject = object ? object?.createdById === user?.id : activeType;
  const navigate = useNavigate();

  useLayoutEffect(() => {
    if (!reservationStatus) {
      setBooking({
        reservationStatus: localStorage.getItem('reservation_status'),
      });
    }
  }, [reservationStatus]);

  useLayoutEffect(() => {
    if (reservationStatus) {
      localStorage.setItem('reservation_status', reservationStatus);
    }
  }, [reservationStatus]);

  const iconMode = useCallback((colorIcon, sector) => {
    return sector?.place?.includes?.('free') ? (
      <FreeZoneIcon
        style={{
          height: px(47),
          width: px(39),
          color: colorIcon,
        }}
      />
    ) : sector?.place?.includes?.('winterFromIce') ? (
      <IceIcon
        style={{
          width: px(35),
          height: px(32),
          color: colorIcon,
        }}
      />
    ) : sector?.services?.includes?.('boat') || sector?.services?.includes?.('myBoat') ? (
      <DinghyIcon
        style={{
          width: px(53),
          height: px(43),
          color: colorIcon,
        }}
      />
    ) : sector?.services?.includes?.('dinghy') || sector?.services?.includes?.('myDinghy') ? (
      <BoatIcon
        style={{
          width: px(57),
          height: px(25),
          color: colorIcon,
        }}
      />
    ) : sector?.services?.includes?.('fishMat') ? (
      <FishMatIcon
        style={{
          width: px(41),
          height: px(27),
          color: colorIcon,
        }}
      />
    ) : sector?.services?.includes?.('fishingRod') ? (
      <FishingRodIcon
        style={{
          width: px(33),
          height: px(41),
          color: colorIcon,
        }}
      />
    ) : sector?.services?.includes?.('spinning') ? (
      <SpinningIcon
        style={{
          width: px(30),
          height: px(31),
          color: colorIcon,
        }}
      />
    ) : sector?.services?.includes?.('landingNet') ? (
      <LandingNetIcon
        style={{
          width: px(47),
          height: px(47),
          color: colorIcon,
        }}
      />
    ) : sector?.services?.includes?.('cage') ? (
      <CageIcon
        style={{
          width: px(57),
          height: px(36),
          color: colorIcon,
        }}
      />
    ) : sector?.services?.includes?.('float') ? (
      <FloatIcon
        style={{
          width: px(39),
          height: px(37),
          color: colorIcon,
        }}
      />
    ) : sector?.services?.includes?.('instructor') ? (
      <InstructorIcon
        style={{
          width: px(54),
          height: px(37),
          color: colorIcon,
        }}
      />
    ) : sector?.services?.includes?.('grill') ? (
      <GrillIcon
        style={{
          width: px(31),
          height: px(32),
          color: colorIcon,
        }}
      />
    ) : sector?.watersideObject?.includes?.('cottage') ? (
      <CottageIcon
        style={{
          width: px(40),
          height: px(27),
          color: colorIcon,
        }}
      />
    ) : sector?.watersideObject?.includes?.('bath') ? (
      <BathIcon
        style={{
          height: px(33),
          width: px(36),
          color: colorIcon,
        }}
      />
    ) : sector?.watersideObject?.includes?.('safari') ? (
      <AwningIcon
        style={{
          width: px(33),
          height: px(28),
          color: colorIcon,
        }}
      />
    ) : sector?.watersideObject?.includes?.('house') ||
      sector?.watersideObject?.includes?.('ecoHouse') ||
      sector?.watersideObject?.includes?.('trailer') ? (
      <HouseIcon
        style={{
          height: px(31),
          width: px(27),
          color: colorIcon,
        }}
      />
    ) : sector?.watersideObject?.includes?.('alcove') ? (
      <AlcoveIcon
        style={{
          height: px(27),
          width: px(35),
          color: colorIcon,
        }}
      />
    ) : sector?.watersideObject?.includes?.('tent') ? (
      <CanopyIcon
        style={{
          height: px(27),
          width: px(35),
          color: colorIcon,
        }}
      />
    ) : sector?.watersideObject?.includes?.('hotel') ? (
      <HotelIcon
        style={{
          height: px(34.262),
          width: px(29.446),
          color: colorIcon,
        }}
      />
    ) : sector?.services?.find?.(i => i?.startsWith?.('lure')) ? (
      <LureIcon
        style={{
          width: px(27),
          height: px(24),
          color: colorIcon,
        }}
      />
    ) : (
      <ShoreIcon
        style={{
          width: px(31),
          height: px(29),
          color: colorIcon,
        }}
      />
    );
  }, []);

  const getReservations = useMemo(() => {
    // eslint-disable-next-line sonarjs/no-unused-collection
    const reservationArray = [];

    let reservatonsFound = isUserOwnerObject ? objectReservations?.data : reservations;

    if (isArray(reservatonsFound) && reservatonsFound.length > 0) {
      /**
       * unInclide PENDING && PAUSE && SPORT
       */
      reservatonsFound = reservatonsFound.filter(
        item =>
          item?.status !== ReservationStatus.PENDING &&
          item?.type !== ReservetionsTypes.PAUSE &&
          item?.type !== ReservetionsTypes.SPORT,
      );
      /**
       * Filter CANCELLED & REJECTED
       */
      if (
        reservationStatus === ReservationStatusForMenu.CANCELLED ||
        reservationStatus === ReservationStatusForMenu.REJECTED
      ) {
        reservatonsFound = reservatonsFound.filter(
          item =>
            item?.status === ReservationStatus.CANCELLED ||
            item?.status === ReservationStatus.REJECTED,
        );
      }
      /**
       * Filter PAST (COMPLETE)
       */
      if (reservationStatus === ReservationStatusForMenu.PAST) {
        reservatonsFound = reservatonsFound.filter(
          item => item?.status === ReservationStatus.COMPLETE,
        );
      }

      /**
       * Filter UPCOMING startDate > now date
       */
      if (reservationStatus === ReservationStatusForMenu.UPCOMING) {
        reservatonsFound = reservatonsFound.filter(
          item =>
            item?.status === ReservationStatus.CONFIRMED && new Date(item.startDate) > new Date(),
        );
      }
      /**
       * Filter CURRENT startDate < now date
       */
      if (reservationStatus === ReservationStatusForMenu.CURRENT) {
        reservatonsFound = reservatonsFound.filter(
          item =>
            item?.status === ReservationStatus.START &&
            new Date(item.startDate) < new Date() &&
            new Date(item.endDate) > new Date(),
        );
      }
      /**
       * Filter from Dropdown
       */
      if (dropdownValue && dropdownValue !== 'All') {
        reservatonsFound = reservatonsFound?.filter(
          item => item?.sections[0]?.locationId === dropdownValue,
        );
      }
      /**
       * Sort
       */
      if (sortSelectedValue) {
        if (sortSelectedValue?.value === SORT_TYPES.TIME.value) {
          reservatonsFound.sort((a, b) => new Date(a.startDate) - new Date(b.startDate));
        }

        if (sortSelectedValue?.value === SORT_TYPES.CONSISTENTLY) {
          reservatonsFound.sort((a, b) => a.id - b.id);
        }

        if (sortSelectedValue?.value === SORT_TYPES.DISCOUNTS) {
          // eslint-disable-next-line no-unsafe-optional-chaining
          reservatonsFound.sort((a, b) => a.sections[0]?.discount - b.sections[0]?.discount);
        }
      }

      if (calendarData?.startDate && calendarData.endDate) {
        reservatonsFound = reservatonsFound.filter(
          item =>
            new Date(item.startDate) >= new Date(calendarData?.startDate) &&
            new Date(item.startDate) <= new Date(calendarData.endDate),
        );
      }

      // eslint-disable-next-line no-restricted-syntax
      for (const item of reservatonsFound) {
        const {
          id,
          startDate,
          endDate,
          user: { name, avatar, country, town },
          sections,
        } = item ?? {};
        const transformedPlaceOfNames = sections[0].place.map(el => {
          return PlaceTypes[el?.name];
        });

        sections[0].icon = iconMode('white', sections[0]);
        sections[0].type = transformedPlaceOfNames.join(' ');

        reservationArray.push({
          id,
          startDate: new Date(startDate),
          endDate: new Date(endDate),
          avatar: avatar?.url ? `${import.meta.env.VITE_REACT_APP_STATIC_URL}${avatar?.url}` : null,
          name,
          location: `${country} ${town}`,
          sector: sections[0],
        });
      }
    }

    return reservationArray;
  }, [reservations, objectReservations, calendarData, dropdownValue, sortSelectedValue]);

  const renderCalendar = horizontal => (
    <Calendar
      isPreviousDates
      value={calendarData}
      ownerView
      onController={setController}
      startTime={null}
      endTime={null}
      onChange={value => {
        setCalendarData(value);
      }}
      horizontal={horizontal}
      multiple={reservationStatus !== ReservationStatusForMenu.CURRENT}
    />
  );
  const getHeaderIcon = () => {
    if (reservationStatus === ReservationStatusForMenu.UPCOMING) {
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

    if (reservationStatus === ReservationStatusForMenu.CURRENT) {
      return (
        <div
          style={{
            marginTop: px(-12),
          }}
        >
          <Icon
            type={TypesIcon.BOOKING_CHEARE_WT_MAN_BLACK}
            viewBox="0 0 34.17 43.98"
            width={px(34.17)}
            height={px(43.98)}
          />
        </div>
      );
    }

    if (reservationStatus === ReservationStatusForMenu.PAST) {
      return (
        <Icon
          type={TypesIcon.BOOKING_CHEARE_ROTATE_BLACK}
          viewBox="0 0 58 43"
          width={px(58)}
          height={px(43)}
        />
      );
    }

    if (reservationStatus === ReservationStatusForMenu.CANCELLED) {
      return (
        <Icon
          type={TypesIcon.BOOKING_PULSE_BLACK}
          viewBox="0 0 31.56 34.8"
          width={px(31.56)}
          height={px(34.8)}
        />
      );
    }

    return null;
  };

  const locationsForDropdown = useMemo(() => {
    if (locations) {
      const locationWtPsevdoAll = [...locations];
      locationWtPsevdoAll.push({ name: 'Все', id: 'All' });
      return locationWtPsevdoAll;
    }

    return [];
  }, [locations]);

  useEffect(() => {
    if (calendarData.startDate && calendarData.endDate) {
      const start = {
        year: moment(calendarData?.startDate).year().toString(),
        day: moment(calendarData?.startDate).date().toString(),
        month: MonthTypes[`0${(moment(calendarData?.startDate).month() + 1).toString()}`],
      };

      const end = {
        year: moment(calendarData?.endDate).year().toString(),
        day: moment(calendarData?.endDate).date().toString(),
        month: MonthTypes[`0${(moment(calendarData?.endDate).month() + 1).toString()}`],
      };

      setPickerValueStart(start);
      setPickerValueEnd(end);
    }
  }, [calendarData]);

  return (
    <main style={{ background: 'none', borderTopWidth: px(1) }}>
      <div
        style={{
          position: 'fixed',
          width: px(320),
          height: '100dvh',
          backgroundImage: `linear-gradient(to right, black, #13125E)`,
          backgroundRepeat: 'no-repeat',
          backgroundSize: wh100d,
          zIndex: -1,
        }}
      />
      <Header
        topPadding={10}
        topMargin={0}
        showHeaderTitle
        headerTitleText={ReservationStatusForMenuTranslate[reservationStatus]}
        showLeftIconElement={<div>123</div>}
        leftChildElement={getHeaderIcon()}
      />

      <div
        style={{
          paddingRight: px(14),
          paddingLeft: px(14),
        }}
      >
        <div
          style={{
            paddingTop: px(14),
            marginBottom: px(14),
          }}
          className="flex justify-between"
        >
          <button type="button">
            <Icon
              type={TypesIcon.BOOKING_CHEARE_WT_TEXT}
              viewBox="0 0 29.1 33.31"
              width={px(29.1)}
              height={px(33.31)}
            />
          </button>
          <div
            className="flex justify-between"
            style={{
              width: px(159),
            }}
          >
            <button
              type="button"
              className="opacity-50"
              onClick={() => {
                setSortShow(!sortShow);
              }}
            >
              <Icon
                type={TypesIcon.SORT}
                viewBox="0 0 24 23.61"
                width={px(24)}
                height={px(23.61)}
                color="#ffffff"
              />
            </button>
            <button
              type="button"
              onClick={() => {
                setIsListReservationHorisontal(!isListReservationHorisontal);
              }}
            >
              {isListReservationHorisontal === true ? (
                <Icon
                  type={TypesIcon.HORISONTAL_WHITE_VERTICAL}
                  viewBox="0 0 8 30"
                  width={px(10)}
                  height={px(28)}
                  color="#ffffff"
                  fill="#FFFFFF"
                />
              ) : (
                <Icon
                  type={TypesIcon.HORISONTAL_WHITE}
                  viewBox="0 0 30 8"
                  width={px(28)}
                  height={px(10)}
                  color="#ffffff"
                  fill="#FFFFFF"
                />
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                navigate(-1);
              }}
            >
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
        <ReservationList
          reservations={getReservations}
          horizontal={isListReservationHorisontal}
          onReservationClick={reservation => {
            navigate(
              `/booking/${reservation?.sector?.location?.eventId}/reservation/${reservation?.id}`,
            );
          }}
        />
      </div>
      {sortShow && (
        <DraggableModal
          isShowClosePopupLine={false}
          onClose={() => {
            setSortShow(false);
          }}
          isLine={false}
        >
          <div>
            <div
              style={{
                position: 'fixed',
                width: px(320),
                height: '100dvh',
                backgroundImage: `linear-gradient(to right, black, #13125E)`,
                backgroundRepeat: 'no-repeat',
                backgroundSize: wh100d,
                zIndex: -1,
              }}
            />
            <Header
              headerTitleText="Бронирования"
              topMargin={0}
              topPadding={10}
              showCrossButton
              showHeaderTitle
              showLeftIconElement={false}
              showLeftBackButton={false}
              backHandler={() => {
                setSortShow(false);
              }}
            />
          </div>
          <div
            style={{
              paddingRight: px(15),
              paddingLeft: px(15),
            }}
          >
            <div
              className="flex justify-center"
              style={{
                paddingTop: px(29),
                paddingBottom: px(20),
              }}
            >
              <div style={{ width: px(30) }}>
                <Icon
                  style={{
                    opacity: '50%',
                  }}
                  type={TypesIcon.SETTINGSBOOKING}
                  width={px(20)}
                  height={px(19)}
                  viewBox="0 0 20 19"
                />
              </div>
              <h4 style={{ fontSize: px(32), color: 'white', opacity: '50%' }}>Сортировка</h4>
            </div>
            <div
              style={{
                marginBottom: px(33),
              }}
            >
              {/*
               * Location config:
               */}
              {isUserOwnerObject && locations instanceof Object && (
                <Dropdown
                  light
                  items={locationsForDropdown?.map(({ name: label, id: value }) => ({
                    label,
                    value,
                  }))}
                  value={dropdownValue}
                  onChange={value => {
                    setDropdownValue(value);
                  }}
                />
              )}
            </div>
            <div>
              {Object.values(SORT_TYPES).map(item => (
                <div
                  key={item?.value}
                  className="flex flex-row items-center justify-between"
                  style={{
                    marginBottom: px(50),
                  }}
                >
                  <span
                    style={{
                      color: 'white',
                      fontSize: px(20),
                      opacity: sortSelectedValue.value === item?.value ? '100%' : '50%',
                    }}
                  >
                    {item?.label}
                  </span>
                  <Checkbox
                    checked={sortSelectedValue.value === item?.value}
                    value={item?.value}
                    onChange={() => {
                      setSortSelectedValue(item);
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </DraggableModal>
      )}
      <ScrollButtonsContainer>
        <CircleButton
          icon={{
            type: TypesIcon.CALENDAR,
            viewBox: '0 0 26.09 27.72',
            width: px(26.09),
            height: px(27.72),
          }}
          onClick={() => {
            setShowCalendarModal(!showCalendarModal);
          }}
        />
        <CircleButton
          icon={{
            type: TypesIcon.SEARCH,
            viewBox: '0 0 23.36 23.36',
            width: px(23.36),
            height: px(23.36),
          }}
          onClick={() => {
            setShowSearch(true);
          }}
        />
      </ScrollButtonsContainer>
      {showCalendarModal && (
        <DraggableModal
          isShowClosePopupLine={false}
          onClose={() => {
            setShowCalendarModal(false);
          }}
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
            backHandler={() => {
              setShowCalendarModal(false);
            }}
            headerTitleText="Календарь"
            topMargin={0}
            showHeaderTitle
            showLeftBackButton
            showCrossButton={false}
            rightChildElement={
              <button
                type="button"
                onClick={() => {
                  controller?.jumpToDate(new Date());
                }}
                style={{
                  marginRight: px(-9),
                }}
              >
                <Icon
                  style={{
                    opacity: '50%',
                  }}
                  type={TypesIcon.CALENDAR_202_NEXT}
                  width={px(45)}
                  height={px(45)}
                  viewBox="0 0 45 45"
                />
              </button>
            }
          />
          <div
            style={{
              position: 'fixed',
              top: 0,
              width: px(320),
              height: '100dvh',
              backgroundImage: `url(${bgBlue})`,
              backgroundRepeat: 'no-repeat',
              backgroundSize: wh100d,
              zIndex: -1,
            }}
          />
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
          <ScrollButtonsContainer>
            <CircleButton
              icon={{
                type: TypesIcon.CONFITM_SREEN_SMALL_FOR_BUTTON,
                viewBox: '0 0 19.59 24.18',
                width: px(19.59),
                height: px(24.18),
              }}
              onClick={() => {
                setShowCalendarModal(!showCalendarModal);
              }}
            />
            <CircleButton
              icon={{
                type: TypesIcon.ROUNDEDRETURN,
                viewBox: '1 0 27.45 25.16',
                width: px(27.45),
                height: px(25.16),
              }}
              onClick={() => {
                setCalendarData({ startDate: null, endDate: null });
              }}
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
        setDataPickerId={e => {
          console.log('setDataPickerId e', e);
        }}
        onClick={e => {
          if (event.target.type !== 'button' && dataPickerId === 1) {
            setDataPickerId(0);
          }

          if (event.target.type !== 'button' && dataPickerId === 0) {
            setDataPickerId(1);
          }

          if (event.target.type === 'button') {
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

            console.log('monthMap', monthMap[pickerValueStart.month]);
            console.log(
              'monthMap',
              `${pickerValueStart.year}-${monthMap[pickerValueStart.month]}-${pickerValueStart.day}`,
            );

            const startDate = moment(
              `${pickerValueStart.year}-${monthMap[pickerValueStart.month]}-${pickerValueStart.day}`,
              'YYYY-MMMM-D',
            ).format('ddd MMM DD YYYY');

            console.log('startDate', startDate);
            //
            // const endDate = moment(
            //   `${pickerValueEnd.year}-${monthMap[pickerValueEnd.month]}-${pickerValueEnd.day}`,
            //   'YYYY-MMMM-D',
            // ).format('ddd MMM DD YYYY');

            // const newCalendarData = {
            //   startDate: new Date(startDate),
            //   endDate: new Date(endDate),
            // };

            // console.log('newCalendarData', newCalendarData);
            // console.log('calendarData', calendarData);
            //
            // setCalendarData(newCalendarData);
            //
            // console.log('calendarData', calendarData);
          }
        }}
        isLine
      />
    </main>
  );
};
export default ReservationPages;
