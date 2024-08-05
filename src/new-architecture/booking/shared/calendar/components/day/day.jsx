/* eslint-disable react/no-array-index-key */
/* eslint-disable react-hooks/exhaustive-deps */
import { differenceInDays, isEqual } from 'date-fns';
import React, { useMemo } from 'react';

import { px } from '../../../../../utils';
import { noTime } from '../../utils';

const getDegrees = time => {
  const { hours, minutes } = time || {};
  if (hours === undefined || minutes === undefined) return null;
  return ((hours * 60 + minutes) / 720) * 360;
};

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

  const arcs = useMemo(() => {
    if (startAngle === null || endAngle === null) {
      return [
        {
          length: startAngle === null && endAngle === null ? 360 : 90,
          firstPoint: startAngle === null ? null : startAngle > 360 ? overtimeColor : defaultColor,
          secondPoint: endAngle === null ? null : endAngle > 360 ? overtimeColor : defaultColor,
          color: (startAngle ?? endAngle) > 360 ? overtimeColor : defaultColor,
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
        firstPoint: startAngle > 360 ? overtimeColor : defaultColor,
        secondPoint: endAngle > 360 ? overtimeColor : defaultColor,
        color: startAngle > 360 ? overtimeColor : defaultColor,
      },
    ];
  }, [startAngle, endAngle]);

  const firstPoint = arcs?.[0]?.firstPoint;
  const secondPoint = arcs?.[0]?.secondPoint ?? arcs?.[1]?.secondPoint;

  const dashOffset = `${360 - (startAngle ?? endAngle - 90)}`;

  return (
    <svg viewBox="0 0 38 38" xmlns="http://www.w3.org/2000/svg" className="absolute h-full w-full">
      {startAngle !== null && endAngle !== null && (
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
      )}
    </svg>
  );
};

export const Day = ({
  events = [],
  disabled,
  selected,
  onClick,
  noSeleclionArc,
  noSelectionColor,
  time,
  ...props
}) => {
  const { startHours, endHours, startMinutes, endMinutes } = time || {};

  const date = useMemo(
    () => noTime(props.date),
    [props.date.getFullYear(), props.date.getMonth(), props.date.getDate()],
  );

  const today = useMemo(() => noTime(new Date()), []);
  const isToday = useMemo(() => differenceInDays(date, today) === 0, [date, today]);

  return (
    <div
      className="relative flex items-center justify-center"
      onClick={e => {
        if (!disabled && onClick) {
          onClick(date);
        }
      }}
      aria-hidden
      style={{
        width: px(38),
        height: px(38),
      }}
      {...props}
    >
      {events.map(event => {
        const {
          id,
          startDate,
          endDate,
          color,
          icon,
          canBookFirstDay,
          canBookLastDay,
          competition,
        } = event;

        if (
          isEqual(noTime(startDate), noTime(endDate)) ||
          differenceInDays(date, noTime(startDate)) === 1
        ) {
          if (!competition) {
            return (
              <div
                onClick={() => {
                  if (event.onClick) event.onClick();
                }}
                key={id}
                className="absolute bottom-0 rounded-full"
                style={{
                  width: px(6),
                  height: px(6),
                  backgroundColor: color,
                }}
              />
            );
          }

          if (competition) {
            return (
              <div
                key={id}
                className="absolute flex items-center justify-center rounded-full"
                aria-hidden
                onClick={() => {
                  if (event.onClick) event.onClick();
                }}
                style={{
                  backgroundColor: color,
                  zIndex: 1,
                  width: px(30),
                  height: px(30),
                }}
              >
                {icon?.()}
              </div>
            );
          }
        }

        if (
          (canBookFirstDay && isEqual(date, noTime(startDate))) ||
          (canBookLastDay && isEqual(date, noTime(endDate)))
        )
          return (
            <TimeArc
              key={id}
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
          );

        return (
          <div
            key={id}
            className="absolute bottom-0 rounded-full"
            style={{
              width: px(6),
              height: px(6),
              backgroundColor: color,
            }}
          />
        );
      })}

      {selected && !noSeleclionArc && (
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
