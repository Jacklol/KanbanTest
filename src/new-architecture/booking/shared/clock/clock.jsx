/* eslint-disable no-unsafe-optional-chaining */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-expressions */
/* eslint-disable unicorn/no-array-callback-reference */
/* eslint-disable no-restricted-syntax */
import { addMinutes, differenceInMinutes, format, isEqual, set, startOfDay } from 'date-fns';
import { toZonedTime } from 'date-fns-tz';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useDeepCompareMemo } from 'use-deep-compare';

import { px } from '../../../utils';
import { ReservationStatus } from '../../constants/types';
import { noTime } from '../calendar/utils';
import clockCircleImage from './assets/clock-circle.png';
import clockCircleImageBlue from './assets/clock-crc.png';
import { ClockFace, ReservationPin } from './components';

const Point = ({ angle, color = '#39CA1C', distance = 1, radius, innerRadius = 7.5, x, y }) => (
  <circle
    r={innerRadius}
    cx={x + radius * Math.cos(((angle - 90) * Math.PI) / 180) * distance}
    cy={y + radius * Math.sin(((angle - 90) * Math.PI) / 180) * distance}
    fill={color}
  />
);

const Arc = ({ startAngle, endAngle: inputEndAngle, color = '#39CA1C', startPoint }) => {
  const x = 123;
  const y = 123;
  const radius = 115;

  let endAngle = inputEndAngle;
  if (endAngle < startAngle) {
    endAngle += 360;
  }
  const totalAngle = endAngle - startAngle;

  const polarToCartesian = (centerX, centerY, r, angleInDegrees) => {
    const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180;
    return {
      x: centerX + r * Math.cos(angleInRadians),
      y: centerY + r * Math.sin(angleInRadians),
    };
  };

  const createArcPath = (from, to) => {
    const startCoord = polarToCartesian(x, y, radius, to);
    const endCoord = polarToCartesian(x, y, radius, from);
    const sweepFlag = to - from <= 180 ? '0' : '1';
    return `M ${startCoord.x} ${startCoord.y} A ${radius} ${radius} 0 ${sweepFlag} 0 ${endCoord.x} ${endCoord.y}`;
  };

  if (totalAngle <= 360) {
    const path = createArcPath(startAngle, endAngle);
    return (
      <>
        <path stroke={color} strokeWidth="15" d={path} fill="none" />
        {startPoint && (
          <Point
            angle={startAngle}
            color={color}
            x={x}
            y={y}
            distance={0.88}
            radius={radius}
            innerRadius={6}
          />
        )}
      </>
    );
  }
  const firstArcEnd = startAngle + 180;
  const secondArcEnd = startAngle + 360;
  const extraArcEnd = endAngle;
  const path1 = createArcPath(startAngle, firstArcEnd);
  const path2 = createArcPath(firstArcEnd, secondArcEnd);
  const extraPath = createArcPath(secondArcEnd, extraArcEnd);
  return (
    <>
      <path stroke={color} strokeWidth="15" d={path1} fill="none" />
      <path stroke={color} strokeWidth="15" d={path2} fill="none" />
      <path stroke={color} strokeWidth="15" d={extraPath} fill="none" />
      {startPoint && (
        <Point
          angle={startAngle}
          color={color}
          x={x}
          y={y}
          distance={0.88}
          radius={radius}
          innerRadius={6}
        />
      )}
    </>
  );
};

const TimeArc = ({ start, end, time = 0, gothicPeriod = 0, overtimePeriod = 0 }) => {
  const {
    timeStartAngle,
    timeEndAngle,
    gothicStartAngle,
    gothicEndAngle,
    overtimeStartAngle,
    overtimeEndAngle,
  } = useMemo(() => {
    const anglePerMinute = 0.5; // 360°/720 мин = 0.5° за минуту
    const rawStartMinutes = start.getHours() * 60 + start.getMinutes();
    const startMinutes = rawStartMinutes % 720; // приводим к 12-часовому формату

    let diff = differenceInMinutes(end, start);

    if (diff < 0) diff += 24 * 60; // если конец раньше начала, считаем, что он на следующий день
    const endMinutes = startMinutes + diff;

    const effectiveTimeMinutes = Math.min(startMinutes + time, endMinutes);

    const tStart = startMinutes * anglePerMinute;
    const tEnd = effectiveTimeMinutes * anglePerMinute;

    const gothicEffectiveTimeMinutes = Math.min(startMinutes + time, endMinutes + gothicPeriod);
    const gStart = tEnd;
    const gEnd = gothicEffectiveTimeMinutes * anglePerMinute;

    const overtimeEffectiveTimeMinutes = Math.min(
      startMinutes + time,
      endMinutes + gothicPeriod + overtimePeriod,
    );
    const oStart = gEnd;
    const oEnd = overtimeEffectiveTimeMinutes * anglePerMinute;

    return {
      timeStartAngle: tStart,
      timeEndAngle: tEnd,
      gothicStartAngle: gStart,
      gothicEndAngle: gEnd,
      overtimeStartAngle: oStart,
      overtimeEndAngle: oEnd,
    };
  }, [start, time, end, gothicPeriod, overtimePeriod]);

  if (time <= 0 && gothicPeriod <= 0 && overtimePeriod <= 0) return null;

  return (
    <svg
      version="1.1"
      viewBox="0 0 246 246"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transform"
      style={{ width: px(246), height: px(246) }}
    >
      {typeof timeStartAngle === 'number' && typeof timeEndAngle === 'number' && (
        <Arc startAngle={timeStartAngle} endAngle={timeEndAngle} color="#39CA1C" startPoint />
      )}
      {typeof gothicStartAngle === 'number' && typeof gothicEndAngle === 'number' && (
        <Arc startAngle={gothicStartAngle} endAngle={gothicEndAngle} color="#05FCDD" />
      )}
      {typeof overtimeStartAngle === 'number' && typeof overtimeEndAngle === 'number' && (
        <Arc startAngle={overtimeStartAngle} endAngle={overtimeEndAngle} color="#EA0A0A" />
      )}

      {typeof overtimeEndAngle === 'number' && (
        <Point angle={overtimeEndAngle} color="#EA0A0A" x={123} y={123} radius={115} />
      )}
      {typeof gothicEndAngle === 'number' && (
        <Point angle={gothicEndAngle} color="#05FCDD" x={123} y={123} radius={115} />
      )}
      {typeof timeEndAngle === 'number' && (
        <Point angle={timeEndAngle} color="#39CA1C" x={123} y={123} radius={115} />
      )}
    </svg>
  );
};

export const Clock = React.memo(
  ({
    reservations = [],
    onPinClick,
    single,
    status,
    circle = false,
    zonedEndTime,
    hourOvertimePayment = 0,
    date,
  }) => {
    const [selectedToShow, setSelectedToShow] = useState(null);
    const [reservationTime, setReservationTime] = useState(null);

    const ISOToZonedTime = (d, tz) => (tz ? toZonedTime(d, tz) : new Date(d));

    const today = new Date();
    const selectedDate = date ?? today;

    const isReservationDelayed = reservation => {
      console.log('reservation', reservation);

      const zonedToday = ISOToZonedTime(today, reservation.timeZone);
      const zonedEndDate = ISOToZonedTime(reservation.endDate, reservation.timeZone);
      const zonedSelectedDate = noTime(ISOToZonedTime(selectedDate, reservation.timeZone));

      const totalEndDate = addMinutes(
        zonedEndDate,
        (reservation?.gothicPeriod ?? 0) + (reservation?.overtimePeriod ?? 0),
      );

      console.log(
        'start',
        set(zonedSelectedDate, {
          hours: zonedToday.getHours(),
          minutes: zonedToday.getMinutes(),
        }),
      );
      console.log('end', totalEndDate);

      console.log(
        'set',
        differenceInMinutes(
          set(zonedSelectedDate, {
            hours: zonedToday.getHours(),
            minutes: zonedToday.getMinutes(),
          }),
          totalEndDate,
        ) > 0,
      );

      return (
        differenceInMinutes(
          set(zonedSelectedDate, {
            hours: zonedToday.getHours(),
            minutes: zonedToday.getMinutes(),
          }),
          totalEndDate,
        ) > 0
      );
    };

    const [pins, pinsIn, pinsOut] = useDeepCompareMemo(() => {
      if (single) return [[], [], []];

      const reservationsByTime = reservations.reduce((acc, reservation) => {
        const { startDate, endDate, timeZone } = reservation;

        const zonedStartDate = ISOToZonedTime(startDate, timeZone);
        const zonedEndDate = ISOToZonedTime(endDate, timeZone);
        const zonedSelectedDate = noTime(ISOToZonedTime(selectedDate, timeZone));
        const zonedEndKey = format(zonedEndDate, 'HH:mm');
        const zonedStartKey = format(zonedStartDate, 'HH:mm');

        if (isEqual(startOfDay(zonedStartDate), startOfDay(zonedEndDate))) {
          acc[zonedEndKey] = [...(acc[zonedEndKey] || []), reservation];
          acc[zonedStartKey] = [...(acc[zonedStartKey] || []), reservation];
        } else if (isEqual(zonedSelectedDate, startOfDay(zonedEndDate))) {
          acc[zonedEndKey] = [...(acc[zonedEndKey] || []), reservation];
        } else {
          acc[zonedStartKey] = [...(acc[zonedStartKey] || []), reservation];
        }

        return acc;
      }, {});

      return Object.entries(reservationsByTime).reduce(
        (acc, [time, reservs]) => {
          const timeReservationsIn = reservs
            .filter(reservation => {
              const { startDate, endDate, timeZone } = reservation;
              const zonedStartDate = ISOToZonedTime(startDate, timeZone);
              const zonedEndDate = ISOToZonedTime(endDate, timeZone);
              const zonedSelectedDate = noTime(ISOToZonedTime(selectedDate, timeZone));

              return format(zonedStartDate, 'HH:mm') === time &&
                isEqual(startOfDay(zonedStartDate), startOfDay(zonedEndDate))
                ? isEqual(zonedSelectedDate, startOfDay(zonedStartDate)) &&
                    isEqual(zonedSelectedDate, startOfDay(zonedEndDate))
                : format(zonedStartDate, 'HH:mm') === time &&
                    zonedSelectedDate >= noTime(zonedStartDate) &&
                    zonedSelectedDate <= noTime(zonedEndDate);
            })
            .map(reserv => ({
              ...reserv,
              out: false,
              delayed: !!reserv.delay,
            }));

          const timeReservationsOut = reservs
            .filter(reservation => {
              const zonedEndDate = ISOToZonedTime(reservation.endDate, reservation.timeZone);
              const zonedSelectedDate = noTime(ISOToZonedTime(selectedDate, reservation.timeZone));

              return (
                format(zonedEndDate, 'HH:mm') === time &&
                isEqual(zonedSelectedDate, noTime(zonedEndDate))
              );
            })
            .map(reserv => ({
              ...reserv,
              out: true,
              delayed: isReservationDelayed(reserv),
            }));

          if (timeReservationsOut?.length) {
            acc[2].push({
              time,
              reservations: timeReservationsOut,
              image: timeReservationsOut?.[0]?.avatar,
              text: timeReservationsOut?.[0]?.name?.[0]?.toUpperCase?.(),
              number: timeReservationsOut.length,
            });
          }

          if (timeReservationsIn?.length) {
            acc[1].push({
              time,
              reservations: timeReservationsIn,
              image: timeReservationsIn?.[0]?.avatar,
              text: timeReservationsIn?.[0]?.name?.[0]?.toUpperCase?.(),
              number: timeReservationsIn.length,
            });
          }

          const timeReservations = [...timeReservationsIn, ...timeReservationsOut];

          if (timeReservations?.length) {
            acc[0].push({
              time,
              reservations: timeReservations,
              image: timeReservations?.[0]?.avatar,
              text: timeReservations?.[0]?.name?.[0]?.toUpperCase?.(),
              number: timeReservations.length,
            });
          }
          return acc;
        },
        [[], [], []],
      );
    }, [reservations, single]);

    const reservationsIn = useMemo(
      () => pinsIn.reduce((acc, pin) => [...acc, ...pin.reservations], []),
      [pinsIn],
    );

    const reservationsOut = useMemo(
      () => pinsOut.reduce((acc, pin) => [...acc, ...pin.reservations], []),
      [pinsOut],
    );

    console.log('reservations', reservations);

    const reservation = useDeepCompareMemo(
      () => (single ? reservations[0] : null),
      [reservations, single],
    );

    const zonedReservationStartDate = ISOToZonedTime(reservation?.startDate, reservation?.timeZone);
    const zonedReservationEndDate = ISOToZonedTime(reservation?.endDate, reservation?.timeZone);

    console.log('reservation?.endDate', reservation?.endDate);

    const handleSetReservationTime = useCallback(() => {
      if (zonedReservationStartDate) {
        const zonedToday = ISOToZonedTime(today, reservation?.timeZone);
        console.log('zonedToday', zonedToday);
        console.log('zonedReservationStartDate', zonedReservationStartDate);

        const diff = differenceInMinutes(zonedToday, zonedReservationStartDate);
        console.log('diff', diff);

        setReservationTime(diff);
      }
    }, [zonedReservationStartDate, today, reservation?.timeZone]);

    useEffect(() => {
      if (!single) return;

      handleSetReservationTime();
      const intervalId = setInterval(handleSetReservationTime, 900_000); // 15 min

      () => {
        clearInterval(intervalId);
      };
    }, [single, handleSetReservationTime]);

    const [reservationOvertime, overtimePayment] = useMemo(() => {
      if (!reservation) return [0, 0];

      console.log('zonedReservationEndDatezonedReservationEndDate', zonedReservationEndDate);

      const zonedCurrentStart = addMinutes(zonedReservationStartDate, reservationTime);

      console.log('zonedCurrentStart', zonedCurrentStart);
      console.log('zonedReservationEndDate', zonedReservationEndDate);

      const zonedGothicEnd = addMinutes(zonedReservationEndDate, reservation.gothicPeriod ?? 0);
      const overtimeMinutesDiff = differenceInMinutes(zonedCurrentStart, zonedGothicEnd);
      const appliedOvertimeMinutes =
        overtimeMinutesDiff > 0 ? Math.min(overtimeMinutesDiff, reservation.overtimePeriod) : 0;

      const maxOvertimePayment = Math.min(
        reservation?.objectCheckoutTimeLimit,
        appliedOvertimeMinutes,
      );
      return [
        Math.ceil(appliedOvertimeMinutes),
        appliedOvertimeMinutes ? Math.ceil(hourOvertimePayment * (maxOvertimePayment / 60)) : 0,
      ];
    }, [reservation, reservationTime, hourOvertimePayment]);

    console.log('reservationOvertime', reservationOvertime);

    const showDate = useMemo(
      () =>
        status === ReservationStatus.CANCELLED ||
        status === ReservationStatus.REJECTED ||
        (status === ReservationStatus.CONFIRMED && reservationTime < 0),
      [status, reservationTime],
    );

    const filteredReservationsCount = useMemo(() => {
      const list =
        selectedToShow === 'in'
          ? reservationsIn
          : selectedToShow === 'out'
            ? reservationsOut
            : [...reservationsOut, ...reservationsIn];

      return list.filter(listReservation => {
        if (selectedToShow === 'in') return Boolean(listReservation.delay);
        if (selectedToShow === 'out') return isReservationDelayed(listReservation);
        return listReservation.out
          ? isReservationDelayed(listReservation)
          : Boolean(listReservation.delay);
      }).length;
    }, [selectedToShow, reservationsIn, reservationsOut, isReservationDelayed]);

    const selectedPins = useMemo(() => {
      switch (selectedToShow) {
        case 'in': {
          return pinsIn;
        }
        case 'out': {
          return pinsOut;
        }
        default: {
          return pins;
        }
      }
    }, [selectedToShow, pins, pinsIn, pinsOut]);

    console.log('pins', pins);

    return (
      <div
        style={{
          width: px(290),
          height: px(290),
        }}
        className="relative"
      >
        <ClockFace />
        {(!single || showDate) && (
          <img
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transform"
            style={{
              width: px(224),
              height: px(224),
            }}
            src={circle === true ? clockCircleImageBlue : clockCircleImage}
            alt="clock-circle"
          />
        )}
        {selectedPins.map(pin => (
          <ReservationPin key={pin.time} {...pin} onClick={() => onPinClick?.(pin)} />
        ))}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transform">
          <div
            className="flex"
            style={{
              gap: px(single ? 17 : 22),
            }}
          >
            <div className="flex flex-col">
              {!single && (
                <span
                  className="text-center font-normal leading-none opacity-50"
                  style={{
                    fontSize: px(32),
                    marginBottom: px(11),
                    color:
                      selectedToShow === 'out'
                        ? 'transparent'
                        : selectedToShow === 'in'
                          ? '#39CA1C'
                          : '#05FCDD',
                    opacity: selectedToShow === null ? 0.5 : 1,
                  }}
                >
                  {reservationsIn?.length}
                </span>
              )}
              <span
                className="text-right font-normal uppercase leading-none text-[#05FCDD] opacity-50"
                style={{
                  fontSize: px(15),
                  letterSpacing: px(2),
                  marginBottom: px(single ? 15 : 6),
                }}
                onClick={() => setSelectedToShow(selectedToShow === 'in' ? null : 'in')}
                aria-hidden
              >
                заезд
              </span>
              {reservation && (
                <span
                  className="text-center font-normal leading-none text-[#05FCDD] opacity-50"
                  style={{
                    fontSize: px(32),
                    marginBottom: px(8),
                  }}
                >
                  {zonedReservationStartDate && format(zonedReservationStartDate, 'HH:mm')}
                </span>
              )}
              {!single && (
                <div
                  className="rounded-full"
                  style={{
                    width: px(60),
                    height: px(2),
                    marginBottom: px(21),
                    backgroundColor: selectedToShow === 'in' ? '#39CA1C' : 'transparent',
                  }}
                />
              )}
              {single && !showDate && overtimePayment !== 0 && (
                <span
                  className="text-right font-light uppercase leading-none text-[#05FCDD] opacity-50"
                  style={{
                    fontSize: px(6),
                    letterSpacing: px(1.3),
                    marginBottom: px(12),
                  }}
                >
                  доплата
                </span>
              )}
              {single && !showDate && overtimePayment !== 0 && (
                <span
                  className="text-right font-normal uppercase leading-none text-[#05FCDD]"
                  style={{
                    fontSize: px(20),
                  }}
                >
                  <span
                    style={{
                      color:
                        overtimePayment && !reservation?.penaltyPaymentDate ? '#FF0A0A' : '#05FCDD',
                      opacity: overtimePayment ? 1 : 0.5,
                    }}
                  >
                    {reservation?.penaltyPaymentDate ? 0 : overtimePayment}
                  </span>
                  &nbsp;
                  <span
                    style={{
                      fontSize: px(6),
                      opacity: 0.5,
                      fontWeight: 300,
                      letterSpacing: px(1.3),
                    }}
                  >
                    руб.
                  </span>
                </span>
              )}
              {single && showDate && (
                <span
                  className="text-right font-light uppercase leading-none text-[#05FCDD] opacity-50"
                  style={{
                    fontSize: px(6),
                    letterSpacing: px(1.3),
                    marginBottom: px(12),
                  }}
                >
                  дата
                </span>
              )}
              {single && showDate && reservation && (
                <span
                  className="text-right uppercase leading-none text-[#05FCDD] opacity-50"
                  style={{
                    fontSize: px(20),
                    fontWeight: 300,
                  }}
                >
                  {zonedReservationStartDate && format(zonedReservationStartDate, 'dd.LL.yy')}
                </span>
              )}
            </div>
            <div className="flex flex-col">
              {!single && (
                <span
                  className="text-center font-normal leading-none opacity-50"
                  style={{
                    fontSize: px(32),
                    marginBottom: px(11),
                    color:
                      selectedToShow === 'in'
                        ? 'transparent'
                        : selectedToShow === 'out'
                          ? '#0A84FE'
                          : '#05FCDD',
                    opacity: selectedToShow === null ? 0.5 : 1,
                  }}
                >
                  {reservationsOut?.length}
                </span>
              )}
              <span
                className="text-left font-normal uppercase leading-none text-[#05FCDD] opacity-50"
                style={{
                  fontSize: px(15),
                  letterSpacing: px(2),
                  marginBottom: px(single ? 15 : 6),
                }}
                onClick={() => setSelectedToShow(selectedToShow === 'out' ? null : 'out')}
                aria-hidden
              >
                выезд
              </span>
              {reservation && (
                <span
                  className="text-center font-normal leading-none text-[#05FCDD] opacity-50"
                  style={{
                    fontSize: px(32),
                    marginBottom: px(8),
                  }}
                >
                  {zonedReservationEndDate &&
                    format(zonedEndTime ?? zonedReservationEndDate, 'HH:mm')}
                </span>
              )}
              {!single && (
                <div
                  className="rounded-full"
                  style={{
                    width: px(60),
                    height: px(2),
                    marginBottom: px(21),
                    backgroundColor: selectedToShow === 'out' ? '#0A84FE' : 'transparent',
                  }}
                />
              )}
              <span
                className="font-light uppercase leading-none text-[#05FCDD] opacity-50"
                style={{
                  fontSize: px(6),
                  letterSpacing: px(1.3),
                  marginBottom: px(12),
                  textAlign: single ? 'left' : 'center',
                }}
              >
                {showDate ? 'дата' : 'с задержкой'}
              </span>
              {!single && (
                <span
                  className="text-center font-normal uppercase leading-none"
                  style={{
                    fontSize: px(20),
                    color:
                      selectedToShow === 'in'
                        ? '#39CA1C'
                        : selectedToShow === 'out'
                          ? '#0A84FE'
                          : '#05FCDD',
                    opacity: selectedToShow === null ? 0.5 : 1,
                  }}
                >
                  {filteredReservationsCount}
                </span>
              )}
              {reservation && !showDate && (
                <span
                  className="text-left font-normal uppercase leading-none text-[#05FCDD]"
                  style={{
                    fontSize: px(20),
                  }}
                >
                  <span
                    style={{
                      color: Math.floor(reservationOvertime / 60) > 0 ? '#FF0A0A' : '#05FCDD',
                      opacity: Math.floor(reservationOvertime / 60) > 0 ? 1 : 0.5,
                    }}
                  >
                    {Math.floor(reservationOvertime / 60)}
                  </span>
                  &nbsp;
                  <span
                    style={{
                      fontSize: px(6),
                      opacity: 0.5,
                      fontWeight: 300,
                      letterSpacing: px(1.3),
                    }}
                  >
                    ч.
                  </span>
                  &nbsp;
                  <span
                    style={{
                      color: reservationOvertime % 60 > 0 ? '#FF0A0A' : '#05FCDD',
                      opacity: reservationOvertime % 60 > 0 ? 1 : 0.5,
                    }}
                  >
                    {reservationOvertime % 60}
                  </span>
                  &nbsp;
                  <span
                    style={{
                      fontSize: px(6),
                      opacity: 0.5,
                      fontWeight: 300,
                      letterSpacing: px(1.3),
                    }}
                  >
                    мин.
                  </span>
                </span>
              )}
              {reservation && showDate && (
                <span
                  className="text-left uppercase leading-none text-[#05FCDD] opacity-50"
                  style={{
                    fontSize: px(20),
                    fontWeight: 300,
                  }}
                >
                  {zonedReservationEndDate && format(zonedReservationEndDate, 'dd.LL.yy')}
                </span>
              )}
            </div>
          </div>
        </div>
        {reservation &&
        status !== ReservationStatus.CANCELLED &&
        status !== ReservationStatus.REJECTED ? (
          <TimeArc
            start={zonedReservationStartDate}
            end={zonedReservationEndDate}
            time={reservationTime}
            gothicPeriod={reservation.gothicPeriod}
            overtimePeriod={reservationOvertime}
          />
        ) : null}
      </div>
    );
  },
);

export default Clock;
