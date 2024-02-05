/* eslint-disable no-shadow */
import React, { useEffect, useState } from 'react';

// eslint-disable-next-line import/no-cycle
import { useUserProfile } from '../../../../../hooks';
import { PriceRate } from '../price-rate';

export const PriceSettings = ({ data, type, priceDiscountAction }) => {
  const [priceRate, setPriceRate] = useState();

  const {
    data: { priceGroup, currentPriceGroup, currentPromotionGroup, currentDiscountGroup },
    setData: setUserProfile,
    updateFunction: updateUserProfile,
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

  const setCurrentDiscountGroup = fields =>
    setUserProfile({
      currentDiscountGroup: {
        ...currentDiscountGroup,
        ...fields,
      },
    });

  const handleChange = async time => {
    setPriceRate(time);
    setCurrentPriceGroup({ ...data.prices.find(item => item.type === time) });
    setCurrentPromotionGroup({ ...data.promotions.find(item => item.type === time) });
    setCurrentDiscountGroup({ ...data.discounts.find(item => item.type === time) });
    await updateUserProfile();
  };

  return (
    <div>
      {priceGroup && (
        <PriceRate
          locationType={type}
          priceDiscountAction={priceDiscountAction}
          priceInfo={priceGroup.find(item => item.type === 'DAY')}
          type="День"
          checked={priceRate === 'DAY'}
          onChange={() => handleChange('DAY')}
        />
      )}

      {priceGroup && (
        <PriceRate
          priceDiscountAction={priceDiscountAction}
          locationType={type}
          priceInfo={priceGroup.find(item => item.type === 'TWHOUR')}
          type="Сутки"
          checked={priceRate === 'TWHOUR'}
          onChange={() => handleChange('TWHOUR')}
        />
      )}

      {priceGroup && (
        <PriceRate
          priceDiscountAction={priceDiscountAction}
          locationType={type}
          priceInfo={priceGroup.find(item => item.type === 'NIGHT')}
          type="Ночь"
          checked={priceRate === 'NIGHT'}
          onChange={() => handleChange('NIGHT')}
        />
      )}

      {priceGroup && (
        <PriceRate
          priceDiscountAction={priceDiscountAction}
          locationType={type}
          priceInfo={priceGroup.find(item => item.type === 'HOUR')}
          type="Час"
          checked={priceRate === 'HOUR'}
          onChange={() => handleChange('HOUR')}
        />
      )}
    </div>
  );
};

export default PriceSettings;
