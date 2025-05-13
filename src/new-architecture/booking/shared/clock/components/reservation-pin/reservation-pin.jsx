/* eslint-disable jsx-a11y/click-events-have-key-events */
import React, { useMemo } from 'react';

import { px } from '../../../../../utils';

const RADIUS = 143.5;
const DISTANCE = 0.78;

const COLORS = {
  delayed: '#FF0000',
  out: '#0A84FE',
  available: '#39CA1C',
  numberBackground: 'black',
  defaultBackground: 'white',
};

export const ReservationPin = ({
  time,
  image,
  text,
  number,
  defaultOut = false,
  onClick,
  notAbsolute,
  reservations,
  style,
  defaultAngle,
}) => {
  const angle = useMemo(() => {
    const [hours, minutes] = time?.split?.(':')?.map?.(Number) || [];
    if (hours === undefined || minutes === undefined) return defaultAngle;
    return ((hours * 60 + minutes) / 720) * 360;
  }, [defaultAngle, time]);

  const out = reservations?.length === 1 ? reservations?.[0].out : defaultOut;
  const delayed = reservations?.length === 1 ? reservations?.[0].delayed : false;

  const [x, y] = useMemo(
    () => [
      RADIUS + RADIUS * Math.cos(((angle - 90) * Math.PI) / 180) * DISTANCE + 1,
      RADIUS + RADIUS * Math.sin(((angle - 90) * Math.PI) / 180) * DISTANCE + 2,
    ],
    [angle],
  );

  const backgroundColor = delayed ? COLORS.delayed : out ? COLORS.out : COLORS.available;
  const circleBackground = out ? COLORS.out : COLORS.available;
  const innerBackground = number && number > 1 ? COLORS.numberBackground : COLORS.defaultBackground;

  return (
    <div
      style={
        time
          ? {
              left: px(x),
              transform: `translate(-50%, -50%) rotateZ(${angle - 90}deg)`,
              transformOrigin: '50% 50%',
              top: px(y),
              position: notAbsolute ? 'static' : 'absolute',
            }
          : {}
      }
    >
      <div
        style={{
          position: 'relative',
          width: px(41),
          height: px(32),
          ...style,
        }}
        onClick={onClick}
      >
        <div
          style={{
            position: 'absolute',
            right: px(-5),
            top: '50%',
            width: 0,
            height: 0,
            borderLeft: `${px(14)} solid transparent`,
            borderRight: `${px(14)} solid transparent`,
            borderBottom: `${px(17)} solid ${backgroundColor}`,
            transform: 'translateY(-50%) rotate(90deg)',
          }}
        />
        <div
          style={{
            backgroundColor: circleBackground,
            borderRadius: '100%',
            width: px(32),
            height: px(32),
            padding: px(1),
            position: 'relative',
            zIndex: 2,
          }}
        >
          <div
            style={{
              transform: `rotateZ(${angle ? -(angle - 90) : 0}deg)`,
              transformOrigin: '50% 50%',
              backgroundColor: innerBackground,
              borderRadius: '100%',
              overflow: 'hidden',
              height: '100%',
              fontSize: px(15),
              fontWeight: 400,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {text && !(number > 1) && !image && (
              <span style={{ pointerEvents: 'none' }}>{text}</span>
            )}
            {number > 1 && <span style={{ color: 'white', pointerEvents: 'none' }}>{number}</span>}
            {image && !(number > 1) && (
              <img
                className="h-full w-full"
                style={{ pointerEvents: 'none' }}
                src={image}
                alt="pin"
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReservationPin;

// return (
//   <div
//     className="absolute"
//     onClick={onClick}
//     aria-hidden
//     style={{
//       left: px(x),
//       top: px(y),
//       width: 0,
//       height: 0,
//       position: notAbsolute ? 'static' : 'absolute',
//       ...style,
//     }}
//   >
//     <div>
//       <div
//         style={{
//           transform: `rotateZ(${angle - 180}deg)`,
//           transformOrigin: '50% 50%',
//           width: px(32),
//           height: px(38.5),
//         }}
//       >
//         <div className="relative">
//           <div
//             style={{
//               transform: `scaleX(0.95)`,
//               transformOrigin: '50% 50%',
//             }}
//             className="absolute"
//           >
//             <div
//               style={{
//                 borderRadius: '50% 50% 50% 0',
//                 transformOrigin: '50% 50%',
//                 transform: `rotateZ(-45deg)`,
//                 width: px(32),
//                 height: px(32),
//                 background: backgroundColor,
//               }}
//             />
//           </div>
//           <div
//             className="absolute w-full rounded-full"
//             style={{
//               height: px(32),
//               padding: px(1.5),
//               background: circleBackground,
//             }}
//           >
//             <div
//               className="isolate flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-black"
//               style={{
//                 transform: `rotateZ(${180 - angle}deg)`,
//                 background: innerBackground,
//               }}
//             >
//               {number && number > 1 ? (
//                 <span
//                   className="text-white"
//                   style={{
//                     fontSize: px(15),
//                     fontWeight: 400,
//                   }}
//                 >
//                   {number}
//                 </span>
//               ) : image ? (
//                 <img className="h-full w-full" src={image} alt="pin" />
//               ) : text ? (
//                 <span
//                   style={{
//                     fontSize: px(15),
//                     fontWeight: 400,
//                   }}
//                 >
//                   {text}
//                 </span>
//               ) : null}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   </div>
// );
