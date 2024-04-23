/* eslint-disable no-shadow */
import React, { useLayoutEffect, useRef, useState } from 'react';

import { Checkbox, TariffCard } from '../../../../../../../components';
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
  const refDiv = useRef();

  useLayoutEffect(() => {
    setChecked(defaultChecked);
  }, [defaultChecked]);

  const handleChange = c => {
    setChecked(c);
    if (onChange) onChange(c);
    setTimeout(() => {
      refDiv.current.scrollIntoView();
    }, 0);
  };

  const [priceValue, setPriceValue] = useState(0);

  useLayoutEffect(() => {
    if (locationType === 'FISHING' && priceDiscountAction === 'price') {
      const priceArray = [];
      if (priceInfo.caughtValue !== '0' && priceInfo.caughtValue)
        priceArray.push(+priceInfo.caughtValue);
      if (priceInfo.helpValue !== '0' && priceInfo.helpValue) priceArray.push(+priceInfo.helpValue);
      if (priceInfo.withNormValue !== '0' && priceInfo.withNormValue)
        priceArray.push(+priceInfo.withNormValue);
      if (priceInfo.withoutNormValue !== '0' && priceInfo.withoutNormValue)
        priceArray.push(+priceInfo.withoutNormValue);
      if (priceArray.length > 0) setPriceValue(Math.min(...priceArray));
    } else {
      setPriceValue(priceInfo.cost);
    }
  }, [priceInfo]);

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
          ref={refDiv}
          style={{
            paddingLeft: px(100),
            paddingRight: px(69),
          }}
        >
          <TariffCard
            price={priceValue || '0'}
            isSunActive
            time={priceDiscountAction === 'price' ? priceInfo?.periodStart || '00:00' : '00:00'}
            endTime={priceDiscountAction === 'price' ? priceInfo?.periodEnd || '00:00' : '00:00'}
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

      {checked && priceDiscountAction === 'price' && (
        <PriceInfo locationType={locationType} priceInfo={priceInfo} />
      )}
      {checked && priceDiscountAction === 'action' && <PromotionInfo locationType={locationType} />}
      {checked && priceDiscountAction === 'discount' && (
        <DiscountInfo locationType={locationType} />
      )}
    </div>
  );
};

export default PriceRate;
