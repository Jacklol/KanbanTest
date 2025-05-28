/* eslint-disable react/no-array-index-key */
/* eslint-disable react-hooks/exhaustive-deps */
import { addDays, areIntervalsOverlapping, differenceInDays, isAfter, isEqual } from 'date-fns';
import React, { useMemo } from 'react';

import { ReservetionsTypes } from '@/new-architecture/booking/constants/types';

import { px } from '../../../../../utils';
import { noTime } from '../../utils';

const getDegrees = time => {
  const { hours, minutes } = time || {};
  if (hours === undefined || minutes === undefined) return null;
  return ((hours * 60 + minutes) / 720) * 360;
};

const blueColor = new Set([19, 20, 21, 22, 23, 24, 1, 2, 3, 4, 5, 6]);

const Arc = ({ color, length, dashOffset }) => (
  <circle
    r="16"
    cx="19"
    cy="19"
    stroke={color}
    strokeWidth="1"
    pathLength="360"
    strokeDasharray={`${length} ${360 - length}`}
    strokeDashoffset={dashOffset}
    fill="transparent"
  />
);

const Point = ({ angle, color = '#39CA1C' }) => (
  <circle
    r="3"
    cx={19 + 16 * Math.cos((angle * Math.PI) / 180) * 1}
    cy={19 + 16 * Math.sin((angle * Math.PI) / 180) * 1}
    fill={color}
  />
);

const TimeArc = ({ start, end, defaultColor = '#39CA1C', overtimeColor = '#0A84FE' }) => {
  const startAngle = getDegrees(start);
  const endAngle = getDegrees(end);

  const getCurrentColor = (hours, minutes) => {
    if (hours === 18) return overtimeColor;
    if (hours === 6) return defaultColor;
    if (blueColor.has(hours)) return overtimeColor;
    return defaultColor;
  };

  // console.log('start', start, end);

  const hours = start?.hours || end?.hours;
  const minutes = start?.minutes || end?.minutes;

  let currentStartHours = hours;
  let currentStartMinutes = minutes;
  let currentEndHours = hours;
  let currentEndMinutes = minutes;
  if (start?.hours && end?.hours) {
    if (start.hours + 12 === end.hours) {
      currentStartHours = end.hours;
      currentStartMinutes = end.minutes;
    } else {
      currentStartHours = start.hours;
      currentStartMinutes = start.minutes;
    }
    currentEndHours = end.hours;
    currentEndMinutes = end.minutes;
  }

  const arcs = useMemo(() => {
    if (startAngle === null || endAngle === null) {
      return [
        {
          length: startAngle === null && endAngle === null ? 360 : 90,
          firstPoint:
            startAngle === null ? null : getCurrentColor(currentStartHours, currentStartMinutes),
          secondPoint:
            endAngle === null ? null : getCurrentColor(currentEndHours, currentEndMinutes),
          color: getCurrentColor(hours, minutes),
        },
      ];
    }

    const difference = endAngle - startAngle;

    if (difference > 360)
      return [
        {
          length: 360,
          firstPoint: defaultColor,
          secondPoint: null,
          color: defaultColor,
        },
        {
          length: difference - 360,
          firstPoint: null,
          secondPoint: overtimeColor,
          color: overtimeColor,
        },
      ];

    return [
      {
        length: difference,
        firstPoint: getCurrentColor(currentStartHours, currentStartMinutes),
        secondPoint: getCurrentColor(currentEndHours, currentEndMinutes),
        color: startAngle > 510 ? overtimeColor : defaultColor,
      },
    ];
  }, [startAngle, endAngle]);

  const firstPoint = arcs?.[0]?.firstPoint;
  const secondPoint = arcs?.[0]?.secondPoint ?? arcs?.[1]?.secondPoint;

  const dashOffset = `${360 - (startAngle ?? endAngle - 90)}`;

  return (
    <svg viewBox="0 0 38 38" xmlns="http://www.w3.org/2000/svg" className="absolute h-full w-full">
      <g transform="rotate(-90)" style={{ transformOrigin: '50% 50%' }}>
        {arcs.map(({ length, color }, index) => (
          <Arc
            key={`${index}-arc-${length}`}
            color={color}
            length={length}
            dashOffset={dashOffset}
          />
        ))}
        {secondPoint && <Point angle={endAngle} color={secondPoint} />}
        {firstPoint && <Point angle={startAngle} color={firstPoint} />}
      </g>
    </svg>
  );
};

export const Day = ({
  events = [],
  disabled,
  selected,
  onClick,
  noSelectionArc,
  noSelectionColor,
  time,
  innerKey,
  onIconClick,
  isWithSportOrPause,
  ...props
}) => {
  const { startHours, endHours, startMinutes, endMinutes } = time || {};

  const date = useMemo(
    () => noTime(props.date),
    [props.date.getFullYear(), props.date.getMonth(), props.date.getDate()],
  );

  const today = useMemo(() => noTime(new Date()), []);

  const competitionToday = isWithSportOrPause
    ? events.find(
        event =>
          event.type === ReservetionsTypes.SPORT ||
          (ReservetionsTypes.PAUSE &&
            (isEqual(noTime(event.startDate), noTime(event.endDate)) ||
              differenceInDays(today, noTime(event.startDate)) === 1)),
      )
    : false;

  const isToday = useMemo(
    () => differenceInDays(date, today) === 0 && !competitionToday,
    [date, today, competitionToday],
  );

  return (
    <div
      className="relative flex items-center justify-center"
      onClick={() => {
        if (onClick && (!disabled || selected)) {
          onClick(date);
        }
      }}
      aria-hidden
      style={{
        width: px(40),
        height: px(40),
      }}
      {...props}
    >
      {isWithSportOrPause
        ? events.map((event, index) => {
            const {
              startDate,
              endDate,
              color,
              competitionId,
              icon,
              isSportOrPausePage,
              isSportOrPause,
              iconOpacity,
              type,
            } = event;

            if (
              (isEqual(noTime(startDate), noTime(endDate)) ||
                differenceInDays(date, noTime(startDate)) === 0) &&
              !!color &&
              !!icon
            ) {
              if (!competitionId && type !== ReservetionsTypes.PAUSE) {
                return (
                  <>
                    {isSportOrPausePage && (
                      <div
                        aria-hidden
                        key={innerKey + startDate.getTime() + endDate.getTime() + index}
                        className="absolute rounded-full"
                        style={{
                          width: px(6),
                          height: px(6),
                          bottom: px(1),
                          zIndex: 10,
                          backgroundColor: color,
                        }}
                        onClick={e => {
                          e.stopPropagation();
                          event?.onClick?.();
                          onIconClick?.();
                        }}
                      />
                    )}
                    {!isSportOrPausePage && isEqual(date, noTime(endDate)) ? (
                      <TimeArc
                        key={innerKey + startDate.getTime() + endDate.getTime() + index}
                        start={
                          isEqual(date, noTime(endDate))
                            ? null
                            : {
                                hours: startDate.getHours(),
                                minutes: startDate.getMinutes(),
                              }
                        }
                        end={
                          isEqual(date, noTime(startDate))
                            ? null
                            : {
                                hours: endDate.getHours(),
                                minutes: endDate.getMinutes(),
                              }
                        }
                        defaultColor={color}
                        overtimeColor={color}
                      />
                    ) : null}
                  </>
                );
              }
              return (
                <div
                  key={innerKey + startDate.getTime() + endDate.getTime() + index}
                  className="absolute flex items-center justify-center rounded-full"
                  aria-hidden
                  onClick={e => {
                    e.stopPropagation();
                    event?.onClick?.();
                    onIconClick?.();
                  }}
                  style={{
                    backgroundColor: color,
                    zIndex: 1,
                    width: px(30),
                    height: px(30),
                    opacity: iconOpacity ? 0.3 : 1,
                  }}
                >
                  {icon?.()}
                </div>
              );
            }
            /*        if (!isAfter(date, addDays(new Date(), 4))) {
          console.log(
            'dateRender2',
            date,
            'eventr',
            event,
            'events',
            events,
            noSelectionArc,
            noTime(endDate),
          );
        } */
            if (
              (!noSelectionArc && isEqual(date, noTime(startDate)) && !isSportOrPause) ||
              (!noSelectionArc && isEqual(date, noTime(endDate)))
            )
              return (
                <>
                  <div
                    key={innerKey + startDate.getTime() + endDate.getTime() + index}
                    className="absolute bottom-0 rounded-full"
                    style={{
                      width: px(6),
                      height: px(6),
                      backgroundColor: color,
                      zIndex: 10,
                    }}
                  />
                  <TimeArc
                    key={innerKey + startDate.getTime() + endDate.getTime() + index}
                    start={
                      isEqual(date, noTime(endDate))
                        ? null
                        : {
                            hours: startDate.getHours(),
                            minutes: startDate.getMinutes(),
                          }
                    }
                    end={
                      isEqual(date, noTime(startDate))
                        ? null
                        : {
                            hours: endDate.getHours(),
                            minutes: endDate.getMinutes(),
                          }
                    }
                    defaultColor={color}
                    overtimeColor={color}
                  />
                </>
              );

            return (
              <div
                key={innerKey + startDate.getTime() + endDate.getTime() + index}
                className="absolute bottom-0 rounded-full"
                style={{
                  width: px(6),
                  height: px(6),
                  backgroundColor: color,
                  zIndex: 10,
                }}
              />
            );
          })
        : null}

      {selected && !noSelectionArc && (
        <TimeArc
          start={
            selected === 'start' || selected === true
              ? { hours: startHours, minutes: startMinutes }
              : null
          }
          end={
            selected === 'end' || selected === true
              ? { hours: endHours, minutes: endMinutes }
              : null
          }
        />
      )}

      <span
        style={{
          fontSize: px(20),
          fontWeight: 400,
          color: selected && !noSelectionColor ? '#39CA24' : '#fff',
          opacity: disabled ? 0.5 : 1,
        }}
      >
        {date.getDate()}
      </span>
      {isToday && (
        <div
          className="absolute rounded-full bg-white"
          style={{
            width: px(4),
            height: px(4),
            bottom: px(1),
          }}
        />
      )}
    </div>
  );
};

export default Day;
