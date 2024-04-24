/* eslint-disable no-shadow */
import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';

import { Checkbox, TariffCard } from '../../../../../../../components';
import { px } from '../../../../../../utils';
import { DiscountInfo } from '../discount-info';
import { PriceInfo } from '../price-info';
import { PromotionInfo } from '../promotion-info';

export const PriceRate = ({
  priceInfo,
  discountInfo,
  promotionInfo,
  checked: defaultChecked = false,
  onChange,
  locationType,
  priceDiscountAction,
  type,
}) => {
  const [checked, setChecked] = useState();
  const refDiv = useRef();
  const [promotion, setPromotion] = useState(0);
  const [discount, setDiscount] = useState(0);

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
    if (locationType === 'FISHING') {
      const priceArray = [];
      if (priceInfo?.caughtValue !== '0' && priceInfo?.caughtValue)
        priceArray.push(+priceInfo.caughtValue);
      if (priceInfo?.helpValue !== '0' && priceInfo?.helpValue)
        priceArray.push(+priceInfo.helpValue);
      if (priceInfo?.withNormValue !== '0' && priceInfo?.withNormValue)
        priceArray.push(+priceInfo.withNormValue);
      if (priceInfo?.withoutNormValue !== '0' && priceInfo?.withoutNormValue)
        priceArray.push(+priceInfo.withoutNormValue);
      if (priceArray?.length > 0) setPriceValue(Math.min(...priceArray));
    } else {
      setPriceValue(priceInfo?.cost);
    }
  }, [priceInfo]);

  useEffect(() => {
    if (setDiscount) {
      let promo = 0;
      if (
        discountInfo?.isCaughtValue &&
        discountInfo?.caughtValue &&
        discountInfo?.caughtValue !== '0 %'
      ) {
        if (+discountInfo?.caughtValue.slice(0, -1) > promo) {
          promo = discountInfo?.caughtValue.slice(0, -1);
        }
      }
      if (discountInfo?.helpValue && discountInfo?.helpValue && discountInfo?.helpValue !== '0 %') {
        if (+discountInfo?.helpValue.slice(0, -1) > promo) {
          promo = discountInfo.helpValue?.slice(0, -1);
        }
      }
      if (
        discountInfo?.withoutNormValue &&
        discountInfo?.withoutNormValue &&
        discountInfo?.withoutNormValue !== '0 %'
      ) {
        if (+discountInfo?.withoutNormValue.slice(0, -1) > promo) {
          promo = discountInfo?.withoutNormValue.slice(0, -1);
        }
      }
      if (
        discountInfo?.withNormValue &&
        discountInfo?.withNormValue &&
        discountInfo?.withNormValue !== '0 %'
      ) {
        if (+discountInfo?.withNormValue.slice(0, -1) > promo) {
          promo = discountInfo?.withNormValue.slice(0, -1);
        }
      }
      if (discountInfo?.cost && discountInfo?.cost && discountInfo?.cost !== '0 %') {
        if (+discountInfo?.cost.slice(0, -1) > promo) {
          promo = discountInfo?.cost.slice(0, -1);
        }
      }

      setDiscount(promo);
    }
  }, []);

  useEffect(() => {
    if (setPromotion) {
      let promo = 0;
      if (
        promotionInfo?.isCaughtValue &&
        promotionInfo?.caughtValue &&
        promotionInfo?.caughtValue !== '0 %'
      ) {
        if (+promotionInfo?.caughtValue.slice(0, -1) > promo) {
          promo = promotionInfo?.caughtValue.slice(0, -1);
        }
      }
      if (
        promotionInfo?.helpValue &&
        promotionInfo?.helpValue &&
        promotionInfo?.helpValue !== '0 %'
      ) {
        if (+promotionInfo?.helpValue.slice(0, -1) > promo) {
          promo = promotionInfo?.helpValue.slice(0, -1);
        }
      }
      if (
        promotionInfo?.withoutNormValue &&
        promotionInfo?.withoutNormValue &&
        promotionInfo?.withoutNormValue !== '0 %'
      ) {
        if (+promotionInfo?.withoutNormValue.slice(0, -1) > promo) {
          promo = promotionInfo?.withoutNormValue.slice(0, -1);
        }
      }
      if (
        promotionInfo?.withNormValue &&
        promotionInfo?.withNormValue &&
        promotionInfo?.withNormValue !== '0 %'
      ) {
        if (+promotionInfo?.withNormValue.slice(0, -1) > promo) {
          promo = promotionInfo?.withNormValue.slice(0, -1);
        }
      }
      if (promotionInfo?.cost && promotionInfo?.cost && promotionInfo?.cost !== '0 %') {
        if (+promotionInfo?.cost.slice(0, -1) > promo) {
          promo = promotionInfo?.cost.slice(0, -1);
        }
      }

      setPromotion(promo);
    }
  }, []);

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
            time={priceInfo?.periodStart || '00:00'}
            endTime={priceInfo?.periodEnd || '00:00'}
            typeTime={type}
            promotion={promotion}
            discount={discount}
            priceDiscountAction={priceDiscountAction}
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
        <PriceInfo
          locationType={locationType}
          priceInfo={priceInfo}
          setPriceValue={setPriceValue}
        />
      )}
      {checked && priceDiscountAction === 'action' && (
        <PromotionInfo locationType={locationType} setPromotion={setPromotion} />
      )}
      {checked && priceDiscountAction === 'discount' && (
        <DiscountInfo locationType={locationType} setPromotion={setDiscount} />
      )}
    </div>
  );
};

export default PriceRate;
