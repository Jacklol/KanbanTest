/* eslint-disable no-shadow */
import React, { useState } from 'react';

// eslint-disable-next-line import/no-cycle
import { useProfile } from '../../../../../hooks';
import { PriceRate } from '../price-rate';

export const PriceSettings = ({ data, type, priceDiscountAction }) => {
  const [priceRate, setPriceRate] = useState();

  const {
    data: {
      priceGroup,
      promotionGroup,
      discountGroup,
      currentPriceGroup,
      currentPromotionGroup,
      currentDiscountGroup,
    },
    setData: setProfile,
    updateFunction: updateProfile,
  } = useProfile();

  const setCurrentPriceGroup = fields =>
    setProfile({
      currentPriceGroup: {
        ...currentPriceGroup,
        ...fields,
      },
    });

  const setCurrentPromotionGroup = fields =>
    setProfile({
      currentPromotionGroup: {
        ...currentPromotionGroup,
        ...fields,
      },
    });

  const setCurrentDiscountGroup = fields =>
    setProfile({
      currentDiscountGroup: {
        ...currentDiscountGroup,
        ...fields,
      },
    });

  const handleChange = async time => {
    setPriceRate(time);
    if (priceDiscountAction === 'price')
      setCurrentPriceGroup({ ...data.rates.find(item => item.type === time) });
    if (priceDiscountAction === 'action')
      setCurrentPromotionGroup({ ...data.rates.find(item => item.type === time) });
    if (priceDiscountAction === 'discount')
      setCurrentDiscountGroup({ ...data.rates.find(item => item.type === time) });
    await updateProfile();
  };

  return (
    <div>
      {priceGroup && (
        <PriceRate
          locationType={type}
          priceDiscountAction={priceDiscountAction}
          /* priceInfo={priceGroup?.rates?.find(item => item.type === 'DAY')} */
          priceInfo={
            priceDiscountAction === 'price'
              ? priceGroup?.rates?.find(item => item.type === 'DAY')
              : priceDiscountAction === 'action'
                ? promotionGroup?.rates?.find(item => item.type === 'DAY')
                : discountGroup?.rates?.find(item => item.type === 'DAY')
          }
          type="День"
          checked={priceRate === 'DAY'}
          onChange={() => handleChange('DAY')}
        />
      )}

      {priceGroup && (
        <PriceRate
          priceDiscountAction={priceDiscountAction}
          locationType={type}
          /* priceInfo={priceGroup?.rates?.find(item => item.type === 'TWHOUR')} */
          priceInfo={
            priceDiscountAction === 'price'
              ? priceGroup?.rates?.find(item => item.type === 'TWHOUR')
              : priceDiscountAction === 'action'
                ? promotionGroup?.rates?.find(item => item.type === 'TWHOUR')
                : discountGroup?.rates?.find(item => item.type === 'TWHOUR')
          }
          type="Сутки"
          checked={priceRate === 'TWHOUR'}
          onChange={() => handleChange('TWHOUR')}
        />
      )}

      {priceGroup && (
        <PriceRate
          priceDiscountAction={priceDiscountAction}
          locationType={type}
          /* priceInfo={priceGroup?.rates?.find(item => item.type === 'NIGHT')} */
          priceInfo={
            priceDiscountAction === 'price'
              ? priceGroup?.rates?.find(item => item.type === 'NIGHT')
              : priceDiscountAction === 'action'
                ? promotionGroup?.rates?.find(item => item.type === 'NIGHT')
                : discountGroup?.rates?.find(item => item.type === 'NIGHT')
          }
          type="Ночь"
          checked={priceRate === 'NIGHT'}
          onChange={() => handleChange('NIGHT')}
        />
      )}

      {priceGroup && (
        <PriceRate
          priceDiscountAction={priceDiscountAction}
          locationType={type}
          /* priceInfo={priceGroup?.rates?.find(item => item.type === 'HOUR')} */
          priceInfo={
            priceDiscountAction === 'price'
              ? priceGroup?.rates?.find(item => item.type === 'HOUR')
              : priceDiscountAction === 'action'
                ? promotionGroup?.rates?.find(item => item.type === 'HOUR')
                : discountGroup?.rates?.find(item => item.type === 'HOUR')
          }
          type="Час"
          checked={priceRate === 'HOUR'}
          onChange={() => handleChange('HOUR')}
        />
      )}
    </div>
  );
};

export default PriceSettings;
