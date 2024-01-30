import React from 'react';

import { TarifCard } from '../../../../../../components/tarif-card';
import { px } from '../../../../../utils';

export const ObjectOffersTarifCards = ({ activeTarifIndex }) => (
  <div className="flex items-center justify-center" style={{ gap: px(10) }}>
    <TarifCard
      price="2500"
      time="06:00"
      endTime="19:00"
      typeTime="День"
      isSunActive
      bgClassName="transparent rounded-[15%] border-[1px] border-solid border-[#444444]"
      priceColor="#0A84FE"
      activeCard={activeTarifIndex === 1}
    />
    <TarifCard
      price="143500"
      time="06:00"
      endTime="19:00"
      typeTime="Сутки"
      isSunActive
      priceColor="#0A84FE"
      bgClassName="transparent rounded-[15%] border-[1px] border-solid border-[#444444]"
      activeCard={activeTarifIndex === 2}
    />
    <TarifCard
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

export default ObjectOffersTarifCards;
