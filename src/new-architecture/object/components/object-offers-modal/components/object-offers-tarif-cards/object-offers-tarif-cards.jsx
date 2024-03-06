import React from 'react';

import { TariffСard } from '../../../../../../components/tariff-card';
import { px } from '../../../../../utils';

const fillEmptyTariffCards = tariffCards => {
  const maxTariffCards = 3;
  const filledTariffCards = [...tariffCards];

  while (filledTariffCards.length < maxTariffCards) {
    filledTariffCards.push(
      {
        cost: '0000',
        periodStart: '00',
        periodEnd: '00',
        priceType: 'СУТКИ',
      },
      {
        cost: '0000',
        periodStart: '00',
        periodEnd: '00',
        priceType: 'ДЕНЬ',
      },
      {
        cost: '0000',
        periodStart: '00',
        periodEnd: '00',
        priceType: 'НОЧЬ',
      },
    );
  }

  return filledTariffCards.slice(0, maxTariffCards);
};

export const ObjectOffersTariffСards = ({ tariffCards }) => {
  const filledTariffCards = fillEmptyTariffCards(tariffCards);

  return (
    <div className="flex items-center justify-center" style={{ gap: px(10), height: px(150) }}>
      {filledTariffCards.map((tariff, index) => (
        <TariffСard
          key={index}
          price={tariff.cost}
          time={tariff.periodStart}
          endTime={tariff.periodEnd}
          typeTime={tariff.priceType}
          disabled={
            tariff.periodStart === null ||
            tariff.periodStart === '00' ||
            tariff.periodEnd === null ||
            tariff.periodEnd === '' ||
            tariff.cost === null ||
            tariff.cost === '0000'
          }
          bgClassName="transparent rounded-[15%] border-[1px] border-solid border-[#444444]"
          priceColor="#0A84FE"
        />
      ))}
    </div>
  );
};

export default ObjectOffersTariffСards;
