import { TariffCard } from '@components';
import { px } from '@utils';
import React, { useMemo } from 'react';

const tariffCardsDefault = [
  {
    cost: '0000',
    periodStart: '00',
    periodEnd: '00',
    priceType: 'ДЕНЬ',
    disabled: true,
  },
  {
    cost: '0000',
    periodStart: '00',
    periodEnd: '00',
    priceType: 'СУТКИ',
    disabled: true,
  },
  {
    cost: '0000',
    periodStart: '00',
    periodEnd: '00',
    priceType: 'НОЧЬ',
    disabled: true,
  },
];

export const ObjectOffersTariffCards = ({ tariffCards, handler = () => {} }) => {
  console.log('tariffCards', tariffCards);

  const filledTariffCards = useMemo(
    () => (tariffCards.length > 0 ? tariffCards : tariffCardsDefault),
    [tariffCards],
  );

  return (
    <div className="flex items-center justify-center" style={{ gap: px(10), height: px(150) }}>
      {filledTariffCards.map(tariff => {
        const { cost, periodStart, periodEnd, priceType, disabled } = tariff ?? {};

        return (
          <TariffCard
            handler={() => {
              handler(tariff);
            }}
            key={priceType}
            showPrice={!disabled}
            price={cost}
            showTime={!disabled}
            startTime={periodStart}
            endTime={periodEnd}
            typeTime={priceType}
            disabled={disabled}
            bgClassName="transparent rounded-[15%] border-[1px] border-solid border-[#444444]"
            priceColor="#0A84FE"
          />
        );
      })}
    </div>
  );
};

export default ObjectOffersTariffCards;
