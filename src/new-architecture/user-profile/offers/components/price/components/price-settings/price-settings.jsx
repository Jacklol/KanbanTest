/* eslint-disable no-shadow */
import React, { useState } from 'react';

// eslint-disable-next-line import/no-cycle
import { useUserProfile } from '../../../../../hooks';
import { PriceRate } from '../price-rate';

export const PriceSettings = ({ type }) => {
  const [priceRate, setPriceRate] = useState();

  const {
    data: { priceGroup, currentPriceGroup, currentPromotionGroup, currentDiscountGroup },
    setData: setUserProfile,
  } = useUserProfile();

  const setCurrentPriceGroup = fields =>
    setUserProfile({
      currentPriceGroup: {
        ...currentPriceGroup,
        ...fields,
      },
    });

  const setCurrentPromotionGroup = fields =>
    setUserProfile({
      currentPromotionGroup: {
        ...currentPromotionGroup,
        ...fields,
      },
    });

  return (
    <div>
      {priceGroup && (
        <PriceRate
          locationType={type}
          priceInfo={priceGroup.find(item => item.type === 'DAY')}
          type="День"
          checked={priceRate === 'DAY'}
          onChange={() => {
            setPriceRate('DAY');
            setCurrentPriceGroup({ ...priceGroup.find(item => item.type === 'DAY') });
            setCurrentPromotionGroup({ ...priceGroup.find(item => item.type === 'DAY') });
          }}
        />
      )}

      {priceGroup && (
        <PriceRate
          locationType={type}
          priceInfo={priceGroup.find(item => item.type === 'TWHOUR')}
          type="Сутки"
          checked={priceRate === 'TWHOUR'}
          onChange={() => {
            setPriceRate('TWHOUR');
            setCurrentPriceGroup({ ...priceGroup.find(item => item.type === 'TWHOUR') });
            setCurrentPromotionGroup({ ...priceGroup.find(item => item.type === 'TWHOUR') });
          }}
        />
      )}

      {priceGroup && (
        <PriceRate
          locationType={type}
          priceInfo={priceGroup.find(item => item.type === 'NIGHT')}
          type="Ночь"
          checked={priceRate === 'NIGHT'}
          onChange={() => {
            setPriceRate('NIGHT');
            setCurrentPriceGroup({ ...priceGroup.find(item => item.type === 'NIGHT') });
            setCurrentPromotionGroup({ ...priceGroup.find(item => item.type === 'NIGHT') });
          }}
        />
      )}

      {priceGroup && (
        <PriceRate
          locationType={type}
          priceInfo={priceGroup.find(item => item.type === 'HOUR')}
          type="Час"
          checked={priceRate === 'HOUR'}
          onChange={() => {
            setPriceRate('HOUR');
            setCurrentPriceGroup({ ...priceGroup.find(item => item.type === 'HOUR') });
            setCurrentPromotionGroup({ ...priceGroup.find(item => item.type === 'HOUR') });
          }}
        />
      )}
    </div>
  );
};

export default PriceSettings;
