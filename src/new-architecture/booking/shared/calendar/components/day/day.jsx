import { differenceInDays, isEqual } from 'date-fns';
import React, { useMemo } from 'react';

import { px } from '../../../../../utils';
import { noTime } from '../../utils';

const getDegrees = time => {
  const [hours, minutes] = time?.split?.(':')?.map?.(Number) || [];
  if (hours === undefined || minutes === undefined) return null;
  return ((hours * 60 + minutes) / 720) * 360;
};

const Point = ({ angle, color = '#39CA1C' }) => (
  <circle
    r="3"
    cx={19 + 16 * Math.cos((angle * Math.PI) / 180) * 1}
    cy={19 + 16 * Math.sin((angle * Math.PI) / 180) * 1}
    fill={color}
  />
);

const getArcsLengths = (startAngle, endAngle) => {
  if ((startAngle === null && endAngle !== null) || (endAngle === null && startAngle !== null))
    return [90];

  if ((startAngle === null && endAngle === null) || startAngle > endAngle) return [360];

  const difference = endAngle - startAngle;

  if (difference > 360) return [360, difference - 360];

  return [difference];
};

const TimeArc = ({ start, end, color = '#39CA1C', overtimeColor = '#0A84FE' }) => {
  const startAngle = getDegrees(start);
  const endAngle = getDegrees(end);

  const [firstArcLength, secondArcLength] = getArcsLengths(startAngle, endAngle);
  const dashOffset = `${360 - (startAngle ?? endAngle - 90)}`;

  return (
    <svg viewBox="0 0 38 38" xmlns="http://www.w3.org/2000/svg" className="absolute h-full w-full">
      <g transform="rotate(-90)" style={{ transformOrigin: '50% 50%' }}>
        <circle
          r="16"
          cx="19"
          cy="19"
          stroke={color}
          strokeWidth="1"
          pathLength="360"
          strokeDasharray={`${firstArcLength} ${360 - firstArcLength}`}
          strokeDashoffset={dashOffset}
          fill="transparent"
        />
        {secondArcLength && (
          <circle
            r="16"
            cx="19"
            cy="19"
            stroke={overtimeColor}
            strokeWidth="1"
            pathLength="360"
            strokeDasharray={`${secondArcLength} ${360 - secondArcLength}`}
            strokeDashoffset={dashOffset}
            fill="transparent"
          />
        )}

        {startAngle !== null && <Point angle={startAngle} color={color} />}
        {endAngle !== null && (
          <Point angle={endAngle} color={secondArcLength ? overtimeColor : color} />
        )}
      </g>
    </svg>
  );
};

export const Day = ({
  date,
  inactive,
  events,
  selected,
  onClick,
  startTime,
  noSeleclionArc,
  noSelectionColor,
  endTime,
  ...props
}) => {
  const [day, month, year] = useMemo(
    () => [date.getDate(), date.getMonth(), date.getFullYear()],
    [date],
  );

  const today = new Date();

  const isToday =
    day === today.getDate() && month === today.getMonth() && year === today.getFullYear();

  return (
    <div
      className="relative flex items-center justify-center"
      onClick={() => {
        if (!inactive && onClick) {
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
        const { id, startDate, endDate, color, icon, canBookFirstDay, canBookLastDay } = event;

        const eventStartTime =
          isEqual(noTime(startDate), date) && canBookFirstDay
            ? `${startDate.getHours()}:${startDate.getMinutes()}`
            : null;
        const eventEndTime =
          isEqual(noTime(endDate), date) && canBookLastDay
            ? `${endDate.getHours()}:${endDate.getMinutes()}`
            : null;

        if (
          isEqual(noTime(startDate), noTime(endDate)) ||
          differenceInDays(noTime(date), noTime(startDate)) === 1
        ) {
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

        if (!eventStartTime && !eventEndTime)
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

        return <TimeArc key={id} start={eventStartTime} end={eventEndTime} color={color} />;
      })}
      {selected && !noSeleclionArc && <TimeArc start={startTime} end={endTime} />}

      <span
        style={{
          fontSize: px(20),
          fontWeight: 400,
          color: selected && !noSelectionColor ? '#39CA24' : '#fff',
          opacity: inactive ? 0.5 : 1,
        }}
      >
        {day}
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
