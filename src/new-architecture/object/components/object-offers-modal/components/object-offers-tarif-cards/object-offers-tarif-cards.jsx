import React from 'react';

import { TarifCard } from '../../../../../../components/tarif-card';
import { px } from '../../../../../utils';

export const ObjectOffersTarifCards = ({ tarifCards }) => (
  <div className="flex items-center justify-center" style={{ gap: px(10), height: px(150) }}>
    {tarifCards?.map(tarif => (
      <TarifCard
        key={tarif?.id}
        price={tarif.cost}
        time={tarif.periodStart}
        endTime={tarif.periodEnd}
        typeTime={tarif.priceType}
        isSunActive
        bgClassName="transparent rounded-[15%] border-[1px] border-solid border-[#444444]"
        priceColor="#0A84FE"
      />
    ))}
  </div>
);

export default ObjectOffersTarifCards;
