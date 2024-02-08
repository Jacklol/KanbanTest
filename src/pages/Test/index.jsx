/* eslint-disable react/jsx-no-useless-fragment */
/* eslint-disable no-shadow */
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import React, { useEffect, useState } from 'react';

import {
  Button,
  Checkbox,
  DatePicker,
  DropdownList,
  FooterDropdown,
  HeaderColorBack,
  RoundedButton,
} from '../../components';
import { DraggableModal } from '../../components/draggable-modal';
import { FishingMenu } from '../../components/fishing-menu';
import { Icon } from '../../components/Icon';
import { PriceMenu } from '../../components/price-menu';
import { appealsPage } from '../../constants/Component';
import { px } from '../../constants/Px';
import { location } from '../../reducers/location/index';
import { TypesIcon } from '../../types/TypesIcon';

export const Test = () => (
  <>
    <div className="fixed left-0 top-0 z-10 w-full bg-[white]">
      <HeaderColorBack onClick={async () => console.log('Back')} />
    </div>
    <div
      style={{
        paddingBottom: px(80),
        paddingTop: px(80),
      }}
    >
      <div>
        <div>
          <p style={{ fontSize: px(32), lineHeight: px(43) }}>Регистрация</p>
          <p style={{ fontSize: px(15), lineHeight: px(20), textAlign: 'center' }}>
            Добавьте соревнование
          </p>
        </div>
      </div>
    </div>
  </>
);
