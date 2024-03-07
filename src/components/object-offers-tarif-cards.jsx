import React from 'react';

import { px } from '../constants/Px';
import { TariffСard } from './tarif-card';

export const ObjectOffersTariffСards = ({ activeTarifIndex }) => (
  <div className="flex items-center justify-center" style={{ gap: px(10) }}>
    <TariffСard
      price="2500"
      time="06:00"
      endTime="19:00"
      typeTime="День"
      isSunActive
      bgClassName="transparent rounded-[15%] border-[1px] border-solid border-[#444444]"
      priceColor="#0A84FE"
      activeCard={activeTarifIndex === 1}
    />
    <TariffСard
      price="143500"
      time="06:00"
      endTime="19:00"
      typeTime="Сутки"
      isSunActive
      priceColor="#0A84FE"
      bgClassName="transparent rounded-[15%] border-[1px] border-solid border-[#444444]"
      activeCard={activeTarifIndex === 2}
    />
    <TariffСard
      price="18000"
      time="06:00"
      endTime="19:00"
      typeTime="Ночь"
      priceColor="#0A84FE"
      bgClassName="transparent rounded-[15%] border-[1px] border-solid border-[#444444]"
      activeCard={activeTarifIndex === 3}
    />
  </div>
);

export default ObjectOffersTariffСards;
