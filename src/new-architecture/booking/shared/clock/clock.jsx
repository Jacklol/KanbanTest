/* eslint-disable no-unsafe-optional-chaining */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-expressions */
/* eslint-disable unicorn/no-array-callback-reference */
/* eslint-disable no-restricted-syntax */
import { addMinutes, differenceInMinutes, format, isEqual, startOfDay } from 'date-fns';
import { toZonedTime } from 'date-fns-tz';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useDeepCompareMemo } from 'use-deep-compare';

import { px } from '../../../utils';
import { ReservationStatus } from '../../constants/types';
import { noTime } from '../calendar/utils';
import clockCircleImage from './assets/clock-circle.png';
import clockCircleImageBlue from './assets/clock-crc.png';
import { ClockFace, ReservationPin } from './components';

const polarToCartesian = (centerX, centerY, radius, angleInDegrees) => {
  const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180;
  return {
    x: centerX + radius * Math.cos(angleInRadians),
    y: centerY + radius * Math.sin(angleInRadians),
  };
};

const Point = ({ angle, color = '#39CA1C', distance = 1, radius, innerRadius = 7.5, x, y }) => (
  <circle
    r={innerRadius}
    cx={x + radius * Math.cos(((angle - 90) * Math.PI) / 180) * distance}
    cy={y + radius * Math.sin(((angle - 90) * Math.PI) / 180) * distance}
    fill={color}
  />
);

const Arc = ({ startAngle, endAngle: defaultEndAngle, color = '#39CA1C', startPoint }) => {
  const x = 123;
  const y = 123;
  const radius = 115;

  const endAngle = useMemo(
    () => (startAngle > defaultEndAngle ? defaultEndAngle + 360 : defaultEndAngle),
    [startAngle, defaultEndAngle],
  );

  const path = useMemo(() => {
    const start = polarToCartesian(x, y, radius, endAngle);
    const end = polarToCartesian(x, y, radius, startAngle);
    const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1';
    return ['M', start.x, start.y, 'A', radius, radius, 0, largeArcFlag, 0, end.x, end.y].join(' ');
  }, [startAngle, endAngle, radius]);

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
};

const TimeArc = ({ start = 0, end = 0, time = 0, gothicPeriod = 0, overtimePeriod = 0 }) => {
  const [timeStartAngle, timeEndAngle] = useMemo(
    () => [(start / 2) % 360, (((start + time > end ? end : start + time) / 2) % 360) - 4],
    [start, time, end],
  );

  const [gothicStartAngle, gothicEndAngle] = useMemo(
    () => [
      timeEndAngle,
      (((start + time > end + gothicPeriod ? end + gothicPeriod : start + time) / 2) % 360) - 4,
    ],
    [timeEndAngle, start, time, end, gothicPeriod],
  );

  const [overtimeStartAngle, overtimeEndAngle] = useMemo(
    () => [
      gothicEndAngle,
      (((start + time > end + gothicPeriod + overtimePeriod
        ? end + gothicPeriod + overtimePeriod
        : start + time) /
        2) %
        360) -
        4,
    ],
    [gothicEndAngle, start, time, end, overtimePeriod],
  );

  if (time <= 0) {
    return null;
  }

  return (
    <svg
      version="1.1"
      viewBox="0 0 246 246"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transform"
      style={{
        width: px(246),
        height: px(246),
      }}
    >
      {typeof timeStartAngle === 'number' && typeof timeEndAngle === 'number' ? (
        <Arc startAngle={timeStartAngle} endAngle={timeEndAngle} color="#39CA1C" startPoint />
      ) : null}
      {typeof gothicStartAngle === 'number' && typeof gothicEndAngle === 'number' ? (
        <Arc startAngle={gothicStartAngle} endAngle={gothicEndAngle} color="#05FCDD" />
      ) : null}
      {typeof overtimeStartAngle === 'number' && typeof overtimeEndAngle === 'number' ? (
        <Arc startAngle={overtimeStartAngle} endAngle={overtimeEndAngle} color="#EA0A0A" />
      ) : null}

      {typeof overtimeEndAngle === 'number' ? (
        <Point angle={overtimeEndAngle} color="#EA0A0A" x={123} y={123} radius={115} />
      ) : null}
      {typeof gothicEndAngle === 'number' ? (
        <Point angle={gothicEndAngle} color="#05FCDD" x={123} y={123} radius={115} />
      ) : null}
      {typeof timeEndAngle === 'number' ? (
        <Point angle={timeEndAngle} color="#39CA1C" x={123} y={123} radius={115} />
      ) : null}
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
    endTime,
    hourOvertimePayment = 0,
    ...props
  }) => {
    const [selectedToShow, setSelectedToShow] = useState(null);
    const [reservationTime, setReservationTime] = useState(null);

    const today = new Date();

    const date = useMemo(
      () => noTime(props?.date ? new Date(props.date) : today),
      [props?.date, today],
    );

    const timezone = 'UTC';

    const isReservationDelayed = reservation => {
      const now = toZonedTime(new Date(), timezone);
      return (
        differenceInMinutes(
          toZonedTime(
            new Date(
              date.getFullYear(),
              date.getMonth(),
              date.getDate(),
              now.getHours(),
              now.getMinutes(),
            ),
            timezone,
          ),
          addMinutes(
            toZonedTime(new Date(reservation.endDate), timezone),
            reservation?.gothicPeriod ?? 0,
          ),
        ) > 0
      );
    };

    const [pins, pinsIn, pinsOut] = useDeepCompareMemo(() => {
      if (single) return [[], [], []];

      const reservationsByTime = reservations.reduce((acc, reservation) => {
        const startZoned = toZonedTime(new Date(reservation.startDate), timezone);
        const endZoned = toZonedTime(new Date(reservation.endDate), timezone);
        if (isEqual(startOfDay(startZoned), startOfDay(endZoned))) {
          const endKey = format(endZoned, 'HH:mm');
          acc[endKey] = [...(acc[endKey] || []), reservation];
          const startKey = format(startZoned, 'HH:mm');
          acc[startKey] = [...(acc[startKey] || []), reservation];
        } else if (isEqual(date, startOfDay(endZoned))) {
          const endKey = format(endZoned, 'HH:mm');
          acc[endKey] = [...(acc[endKey] || []), reservation];
        } else {
          const startKey = format(startZoned, 'HH:mm');
          acc[startKey] = [...(acc[startKey] || []), reservation];
        }
        return acc;
      }, {});

      return Object.entries(reservationsByTime).reduce(
        (acc, [time, reservs]) => {
          const timeReservationsIn = reservs.filter(reservation => {
            const startZoned = toZonedTime(new Date(reservation.startDate), timezone);
            const endZoned = toZonedTime(new Date(reservation.endDate), timezone);
            return format(startZoned, 'HH:mm') === time &&
              isEqual(startOfDay(startZoned), startOfDay(endZoned))
              ? isEqual(date, startOfDay(startZoned)) && isEqual(date, startOfDay(endZoned))
              : format(startZoned, 'HH:mm') === time &&
                  date >= noTime(startZoned) &&
                  date <= noTime(endZoned);
          });
          const timeReservationsOut = reservs.filter(reservation => {
            const endZoned = toZonedTime(new Date(reservation.endDate), timezone);

            return format(endZoned, 'HH:mm') === time && isEqual(date, noTime(endZoned));
          });

          if (timeReservationsOut?.length) {
            acc[2].push({
              time,
              reservations: timeReservationsOut.map(reservation => ({ ...reservation, out: true })),
              image: timeReservationsOut?.[0]?.avatar,
              text: timeReservationsOut?.[0]?.name?.[0]?.toUpperCase?.(),
              number: timeReservationsOut.length,
              delayed: timeReservationsOut.some(reservation => isReservationDelayed(reservation)),
            });
          }

          if (timeReservationsIn?.length) {
            acc[1].push({
              time,
              reservations: timeReservationsIn.map(reservation => ({ ...reservation, out: false })),
              image: timeReservationsIn?.[0]?.avatar,
              text: timeReservationsIn?.[0]?.name?.[0]?.toUpperCase?.(),
              number: timeReservationsIn.length,
              delayed: timeReservationsIn.some(reservation => !!reservation.delay),
            });
          }

          const timeReservations = [...timeReservationsIn, ...timeReservationsOut];

          if (timeReservations?.length) {
            acc[0].push({
              time,
              reservations: timeReservations.map(reservation => {
                const endZoned = toZonedTime(new Date(reservation.endDate), timezone);
                return {
                  ...reservation,
                  out: format(endZoned, 'HH:mm') === time && isEqual(date, noTime(endZoned)),
                };
              }),
              image: timeReservations?.[0]?.avatar,
              text: timeReservations?.[0]?.name?.[0]?.toUpperCase?.(),
              number: timeReservations.length,
              delayed: timeReservations.some(reservation =>
                timeReservations.length > 1
                  ? !!reservation.delay || isReservationDelayed(reservation)
                  : format(
                        toZonedTime(new Date(timeReservations[0].endDate), timezone),
                        'HH:mm',
                      ) === time
                    ? isReservationDelayed(timeReservations[0])
                    : !!timeReservations[0].delay,
              ),
            });
          }
          return acc;
        },
        [[], [], []],
      );
    }, [reservations, single, timezone]);

    const reservationsIn = useMemo(
      () => pinsIn.reduce((acc, pin) => [...acc, ...pin.reservations], []),
      [pinsIn],
    );

    const reservationsOut = useMemo(
      () => pinsOut.reduce((acc, pin) => [...acc, ...pin.reservations], []),
      [pinsOut],
    );

    const reservation = useDeepCompareMemo(
      () => (single ? reservations[0] : null),
      [reservations, single],
    );

    const reservationStartDate = useMemo(
      () =>
        reservation?.startDate ? toZonedTime(new Date(reservation.startDate), timezone) : null,
      [reservation?.startDate, timezone],
    );

    const reservationEndDate = useMemo(
      () => (reservation?.endDate ? toZonedTime(new Date(reservation.endDate), timezone) : null),
      [reservation?.endDate, timezone],
    );

    const reservationStartMinutes = useMemo(
      () =>
        reservationStartDate
          ? reservationStartDate.getHours() * 60 + reservationStartDate.getMinutes()
          : 0,
      [reservationStartDate],
    );

    const reservationEndMinutes = useMemo(
      () =>
        reservationEndDate
          ? reservationEndDate.getHours() * 60 + reservationEndDate.getMinutes()
          : 0,
      [reservationEndDate],
    );

    const handleSetReservationTime = useCallback(() => {
      if (reservationStartDate) {
        const now = toZonedTime(new Date(), timezone);
        const diff = differenceInMinutes(now, reservationStartDate);
        setReservationTime(diff);
      }
    }, [reservationStartDate, timezone]);

    useEffect(() => {
      let intervalId;
      if (single) {
        handleSetReservationTime();
        intervalId = setInterval(() => {
          handleSetReservationTime();
        }, 1000);
      }
      return () => clearInterval(intervalId);
    }, [reservation, handleSetReservationTime, single]);

    const [reservationOvertime, overtimePayment] = useMemo(() => {
      if (!reservation) {
        return [0, 0];
      }
      const currentStart = addMinutes(reservationStartDate, reservationTime);
      const adjustedEnd = addMinutes(reservationEndDate, reservation.gothicPeriod ?? 0);
      const overtime = differenceInMinutes(currentStart, adjustedEnd);
      const value =
        overtime > 0
          ? overtime > reservation.overtimePeriod
            ? reservation.overtimePeriod
            : overtime
          : 0;
      const maxOvertimePayment =
        reservation?.objectCheckoutTimeLimit > value ? value : reservation?.objectCheckoutTimeLimit;
      return [
        Math.ceil(value),
        value ? Math.ceil(hourOvertimePayment * (maxOvertimePayment / 60)) : 0,
      ];
    }, [
      reservation,
      reservationTime,
      reservationStartDate,
      reservationEndDate,
      hourOvertimePayment,
    ]);

    const showDate = useMemo(
      () =>
        status === ReservationStatus.CANCELLED ||
        status === ReservationStatus.REJECTED ||
        (status === ReservationStatus.CONFIRMED && reservationTime < 0),
      [status, reservationTime],
    );
    console.log('selectedToShow', selectedToShow);

    const filteredReservationsCount = useMemo(() => {
      const list =
        selectedToShow === 'in'
          ? reservationsIn
          : selectedToShow === 'out'
            ? reservationsOut
            : reservations;

      const isValidReservation = reserv => {
        if (selectedToShow === 'in') {
          return Boolean(reserv.delay);
        }
        if (selectedToShow === 'out') {
          return isReservationDelayed(reserv);
        }

        console.log('ХУЙЙЙЙЙ', reservations);

        return Boolean(reserv.delay) || isReservationDelayed(reserv);
      };

      return list.filter(isValidReservation).length;
    }, [selectedToShow, reservations, reservationsIn, reservationsOut, isReservationDelayed]);

    console.log('zazahuyyyya', filteredReservationsCount);

    return (
      <div
        style={{
          width: px(290),
          height: px(290),
        }}
        className="relative"
      >
        <ClockFace />
        {single === false || showDate === true ? (
          <img
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transform"
            style={{
              width: px(224),
              height: px(224),
            }}
            src={circle === true ? clockCircleImageBlue : clockCircleImage}
            alt="clock-circle"
          />
        ) : null}
        {(selectedToShow === 'in' ? pinsIn : selectedToShow === 'out' ? pinsOut : pins).map(pin => (
          <ReservationPin key={pin.time} {...pin} onClick={() => onPinClick && onPinClick(pin)} />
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
                  {reservationStartDate && format(reservationStartDate, 'HH:mm')}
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
                  {reservationStartDate && format(reservationStartDate, 'dd.LL.yy')}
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
                  {reservationEndDate &&
                    format(
                      endTime ? toZonedTime(new Date(endTime), timezone) : reservationEndDate,
                      'HH:mm',
                    )}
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
                  {
                    (selectedToShow === 'in'
                      ? reservationsIn
                      : selectedToShow === 'out'
                        ? reservationsOut
                        : reservations
                    ).filter(r =>
                      selectedToShow === 'in'
                        ? !!r.delay
                        : selectedToShow === 'out'
                          ? isReservationDelayed(r)
                          : !!r.delay || isReservationDelayed(r),
                    ).length
                  }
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
                  {reservationEndDate && format(reservationEndDate, 'dd.LL.yy')}
                </span>
              )}
            </div>
          </div>
        </div>
        {reservation &&
        status !== ReservationStatus.CANCELLED &&
        status !== ReservationStatus.REJECTED ? (
          <TimeArc
            start={reservationStartMinutes}
            end={reservationEndMinutes}
            time={reservationTime}
            gothicPeriod={reservation.gothicPeriod}
            overtimePeriod={reservation.overtimePeriod}
          />
        ) : null}
      </div>
    );
  },
);

export default Clock;
