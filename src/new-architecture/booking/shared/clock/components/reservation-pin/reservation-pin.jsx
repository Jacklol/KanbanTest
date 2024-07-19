import React, { useMemo } from 'react';

import { px } from '../../../../../utils';

const RADIUS = 145;
const DISTANCE = 0.8;

export const ReservationPin = ({
  time,
  image,
  text,
  number,
  out,
  delayed,
  onClick,
  notAbsolute,
}) => {
  const angle = useMemo(() => {
    const [hours, minutes] = time?.split?.(':')?.map?.(Number) || [];
    if (hours === undefined || minutes === undefined) return null;
    return ((hours * 60 + minutes) / 720) * 360;
  }, [time]);

  const [x, y] = useMemo(
    () => [
      RADIUS + RADIUS * Math.cos(((angle - 90) * Math.PI) / 180) * DISTANCE - 16,
      RADIUS + RADIUS * Math.sin(((angle - 90) * Math.PI) / 180) * DISTANCE - 19.25,
    ],
    [angle],
  );

  return (
    <div
      className="absolute"
      onClick={onClick}
      aria-hidden
      style={{
        left: px(x),
        top: px(y),
        width: 0,
        height: 0,
        position: notAbsolute ? 'static' : 'absolute',
      }}
    >
      <div>
        <div
          style={{
            transform: `rotateZ(${angle - 180}deg)`,
            transformOrigin: '50% 50%',
            width: px(32),
            height: px(38.5),
          }}
        >
          <div className="relative">
            <div
              style={{
                transform: `scaleX(0.95)`,
                transformOrigin: '50% 50%',
              }}
              className="absolute"
            >
              <div
                style={{
                  borderRadius: '50% 50% 50% 0',
                  transformOrigin: '50% 50%',
                  transform: `rotateZ(-45deg)`,
                  width: px(32),
                  height: px(32),
                  background: delayed ? '#FF0000' : out ? '#0A84FE' : '#39CA1C',
                }}
              />
            </div>
            <div
              className="absolute w-full rounded-full"
              style={{
                height: px(32),
                padding: px(1.5),
                background: out ? '#0A84FE' : '#39CA1C',
              }}
            >
              <div
                className="isolate flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-black"
                style={{
                  transform: `rotateZ(${180 - angle}deg)`,
                  background: number && number > 1 ? 'black' : 'white',
                }}
              >
                {number && number > 1 ? (
                  <span
                    className="text-white"
                    style={{
                      fontSize: px(15),
                      fontWeight: 400,
                    }}
                  >
                    {number}
                  </span>
                ) : image ? (
                  <img className="h-full w-full" src={image} alt="pin" />
                ) : text ? (
                  <span
                    style={{
                      fontSize: px(15),
                      fontWeight: 400,
                    }}
                  >
                    {text}
                  </span>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReservationPin;
