import { px } from '@utils';
import React from 'react';

import { TypesIcon } from '../../../types/TypesIcon';
import { LogoIcon } from '../../icons';
import { Icon } from '../../shared';

export const Tiket = () => {
  console.log(123);
  return (
    <main>
      <div
        style={{
          backgroundImage: `linear-gradient(to right, black, #13125E)`,
          minHeight: px(568),
          paddingLeft: px(15),
          paddingRight: px(15),
        }}
      >
        <div
          className="flex flex-row justify-between"
          style={{
            paddingTop: px(14),
            paddingRight: px(15),
            paddingLeft: px(15),
            height: px(66),
            marginBottom: px(29),
          }}
        >
          <button
            type="button"
            onClick={() => {
              // TODO: move to ???
            }}
          >
            <Icon
              type={TypesIcon.BOOKINGICON}
              viewBox="0 0 29.01 33.31"
              width={px(29.01)}
              height={px(33.31)}
            />
          </button>
          <div className="flex items-end opacity-50">
            <h4
              className="font-light"
              style={{
                color: 'white',
                fontSize: px(32),
                zIndex: 1,
              }}
            >
              Билет
            </h4>
          </div>
          <button
            type="button"
            className="opacity-50"
            onClick={() => {
              // TODO: move to ???
            }}
          >
            <Icon
              type={TypesIcon.LISTBOOKINGICON}
              viewBox="0 0 30 30"
              width={px(30)}
              height={px(30)}
            />
          </button>
        </div>
        <div
          style={{
            backgroundColor: 'white',
            borderRadius: px(10),
            width: px(290),
            height: px(318),
            zIndex: -2,
          }}
        >
          {/* style component start */}
          <div className="flex w-full justify-center">
            <div
              style={{
                width: px(68),
                height: px(26),
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  marginTop: px(-35),
                  zIndex: 0,
                  backgroundColor: '#050730',
                  borderRadius: '50%',
                  width: px(68),
                  height: px(52),
                }}
              />
            </div>
          </div>
          {/* style component end */}
          <div
            className="flex justify-between"
            style={{
              paddingLeft: px(35),
              paddingRight: px(31),
            }}
          >
            <div
              className="flex items-center justify-center shadow-md"
              style={{
                width: px(45),
                height: px(45),
                borderRadius: px(15),
              }}
            >
              <LogoIcon
                style={{
                  width: px(28.95),
                  height: px(32.35),
                  paddingLeft: px(5),
                }}
              />
            </div>
            <div className="flex flex-col items-end">
              <p
                className="font-light"
                style={{
                  fontSize: px(10),
                  lineHeight: px(12),
                }}
              >
                НОМЕР БРОНИ
              </p>
              <p
                style={{
                  fontSize: px(20),
                  lineHeight: px(34),
                }}
              >
                {/* TODO:add dATA */}
                1231
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Tiket;
