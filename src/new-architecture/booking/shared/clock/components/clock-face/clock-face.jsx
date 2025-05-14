import React from 'react';

import { px } from '../../../../../utils';

export const ClockFace = () => (
  <div
    style={{
      width: px(290),
      height: px(290),
      position: 'relative',
      fontFamily: 'Roboto',
    }}
  >
    <span
      className="absolute left-1/2 top-0 -translate-x-1/2 font-normal text-white opacity-50"
      style={{
        fontSize: px(20),
      }}
    >
      12
    </span>
    <span
      className="absolute left-1/2 -translate-x-1/2 font-normal text-white opacity-50"
      style={{
        bottom: px(-3),
        fontSize: px(20),
        zIndex: 2,
      }}
    >
      6
    </span>
    <span
      className="absolute top-1/2 -translate-y-1/2 font-normal text-white opacity-50"
      style={{
        left: px(-3),
        fontSize: px(20),
      }}
    >
      9
    </span>
    <span
      className="absolute top-1/2 -translate-y-1/2 font-normal text-white opacity-50"
      style={{
        right: px(-3),
        fontSize: px(20),
      }}
    >
      3
    </span>
    <svg
      width="290"
      height="290"
      viewBox="0 0 290 290"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full"
    >
      <g clipPath="url(#clip0_7351_525)">
        <path
          d="M129.84 0.790039L130.362 5.76265"
          stroke="white"
          strokeOpacity="0.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M160.164 0.822021L159.641 5.79463"
          stroke="white"
          strokeOpacity="0.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M114.85 3.16992L115.89 8.06066"
          stroke="white"
          strokeOpacity="0.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M175.15 3.16992L174.11 8.06066"
          stroke="white"
          strokeOpacity="0.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M100.19 7.1001L101.735 11.8554"
          stroke="white"
          strokeOpacity="0.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M189.81 7.1001L188.265 11.8554"
          stroke="white"
          strokeOpacity="0.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M86.02 12.54L88.0537 17.1078"
          stroke="white"
          strokeOpacity="0.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M59.77 27.6899L62.7089 31.735"
          stroke="white"
          strokeOpacity="0.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M230.23 27.6899L227.291 31.735"
          stroke="white"
          strokeOpacity="0.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M47.98 37.24L51.3256 40.9557"
          stroke="white"
          strokeOpacity="0.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M37.2402 47.98L40.956 51.3256"
          stroke="white"
          strokeOpacity="0.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M242.02 37.24L238.674 40.9557"
          stroke="white"
          strokeOpacity="0.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M252.76 47.98L249.044 51.3256"
          stroke="white"
          strokeOpacity="0.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M27.6899 59.77L31.735 62.7089"
          stroke="white"
          strokeOpacity="0.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12.54 86.02L17.1078 88.0537"
          stroke="white"
          strokeOpacity="0.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M277.46 86.02L272.892 88.0537"
          stroke="white"
          strokeOpacity="0.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M7.1001 100.19L11.8554 101.735"
          stroke="white"
          strokeOpacity="0.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M282.9 100.19L278.145 101.735"
          stroke="white"
          strokeOpacity="0.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M3.16992 114.85L8.06066 115.89"
          stroke="white"
          strokeOpacity="0.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M286.83 114.85L281.939 115.89"
          stroke="white"
          strokeOpacity="0.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M0.790039 129.84L5.76265 130.363"
          stroke="white"
          strokeOpacity="0.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M289.21 129.84L284.237 130.363"
          stroke="white"
          strokeOpacity="0.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M262.31 59.77L258.265 62.7089"
          stroke="white"
          strokeOpacity="0.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M203.98 12.54L201.946 17.1078"
          stroke="white"
          strokeOpacity="0.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M160.16 289.21L159.638 284.237"
          stroke="white"
          strokeOpacity="0.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M129.836 289.178L130.359 284.205"
          stroke="white"
          strokeOpacity="0.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M175.15 286.83L174.11 281.939"
          stroke="white"
          strokeOpacity="0.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M114.85 286.83L115.89 281.939"
          stroke="white"
          strokeOpacity="0.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M189.81 282.9L188.265 278.145"
          stroke="white"
          strokeOpacity="0.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M100.19 282.9L101.735 278.145"
          stroke="white"
          strokeOpacity="0.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M203.98 277.46L201.946 272.892"
          stroke="white"
          strokeOpacity="0.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M230.23 262.31L227.291 258.265"
          stroke="white"
          strokeOpacity="0.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M59.77 262.31L62.7089 258.265"
          stroke="white"
          strokeOpacity="0.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M242.02 252.76L238.674 249.044"
          stroke="white"
          strokeOpacity="0.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M252.76 242.02L249.044 238.674"
          stroke="white"
          strokeOpacity="0.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M47.98 252.76L51.3256 249.044"
          stroke="white"
          strokeOpacity="0.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M37.2402 242.02L40.956 238.674"
          stroke="white"
          strokeOpacity="0.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M262.31 230.23L258.265 227.291"
          stroke="white"
          strokeOpacity="0.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M277.46 203.98L272.892 201.946"
          stroke="white"
          strokeOpacity="0.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12.54 203.98L17.1078 201.946"
          stroke="white"
          strokeOpacity="0.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M282.9 189.81L278.145 188.265"
          stroke="white"
          strokeOpacity="0.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M7.1001 189.81L11.8554 188.265"
          stroke="white"
          strokeOpacity="0.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M286.83 175.15L281.939 174.11"
          stroke="white"
          strokeOpacity="0.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M3.16992 175.15L8.06066 174.11"
          stroke="white"
          strokeOpacity="0.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M289.21 160.16L284.237 159.637"
          stroke="white"
          strokeOpacity="0.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M0.790039 160.16L5.76265 159.637"
          stroke="white"
          strokeOpacity="0.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M27.6899 230.23L31.735 227.291"
          stroke="white"
          strokeOpacity="0.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M86.02 277.46L88.0537 272.892"
          stroke="white"
          strokeOpacity="0.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M72.5 19.4299L80 32.4203"
          stroke="white"
          strokeOpacity="0.3"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M19.4302 72.5L32.4206 80"
          stroke="white"
          strokeOpacity="0.3"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M217.5 19.4299L210 32.4203"
          stroke="white"
          strokeOpacity="0.3"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M270.57 72.5L257.579 80"
          stroke="white"
          strokeOpacity="0.3"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M217.5 270.57L210 257.58"
          stroke="white"
          strokeOpacity="0.3"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M270.57 217.5L257.579 210"
          stroke="white"
          strokeOpacity="0.3"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M72.5 270.57L80 257.58"
          stroke="white"
          strokeOpacity="0.3"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M19.4302 217.5L32.4206 210"
          stroke="white"
          strokeOpacity="0.3"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>
      <defs>
        <clipPath id="clip0_7351_525">
          <rect width="290" height="290" fill="white" />
        </clipPath>
      </defs>
    </svg>
  </div>
);

export default ClockFace;
