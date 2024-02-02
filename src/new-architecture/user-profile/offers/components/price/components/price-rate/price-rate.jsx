/* eslint-disable no-shadow */
import React, { useLayoutEffect, useState } from 'react';

import { Checkbox, TarifCard } from '../../../../../../../components';
import { px } from '../../../../../../utils';
import { DiscountInfo } from '../discount-info';
import { PriceInfo } from '../price-info';
import { PromotionInfo } from '../promotion-info';

export const PriceRate = ({
  priceInfo,
  checked: defaultChecked = false,
  onChange,
  locationType,
  priceDiscountAction,
  type,
}) => {
  const [checked, setChecked] = useState();

  useLayoutEffect(() => {
    setChecked(defaultChecked);
  }, [defaultChecked]);

  const handleChange = c => {
    setChecked(c);
    if (onChange) onChange(c);
  };

  return (
    <div>
      <div
        style={{
          paddingBottom: px(20),
          paddingTop: px(20),
        }}
        className="flex items-center justify-between"
      >
        <div />
        <div
          style={{
            paddingLeft: px(100),
            paddingRight: px(69),
          }}
        >
          <TarifCard
            price={
              Math.min(
                +priceInfo.caughtValue,
                +priceInfo.helpValue,
                +priceInfo.withNormValue,
                +priceInfo.withoutNormValue,
              ) || '0'
            }
            isSunActive
            time={priceInfo.periodStart || '00:00'}
            endTime={priceInfo.periodEnd || '00:00'}
            typeTime={type}
          />
        </div>
        <Checkbox
          margin
          checked={checked}
          onChange={handleChange}
          style={{
            margin: '0px',
          }}
        />
      </div>

      {checked && priceDiscountAction === 'price' && <PriceInfo locationType={locationType} />}
      {checked && priceDiscountAction === 'action' && <PromotionInfo locationType={locationType} />}
      {checked && priceDiscountAction === 'discount' && (
        <DiscountInfo locationType={locationType} />
      )}
    </div>
  );
};

export default PriceRate;
