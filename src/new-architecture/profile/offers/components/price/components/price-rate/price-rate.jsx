/* eslint-disable unicorn/no-array-for-each */
import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';

import { Checkbox, TariffCard } from '../../../../../../../components';
import { px } from '../../../../../../utils';
import { useProfile } from '../../../../../hooks';
import { DiscountInfo } from '../discount-info';
import { PriceInfo } from '../price-info';
import { PromotionInfo } from '../promotion-info';

export const calculatePriceWithDiscount = (currentDiscountGroup, cost, priceInfo) => {
  const promo = [];

  const calculateDiscount = (priceValue, isActive, discountRate, objectPrice) => {
    if (!isActive) return 0;

    const value = +priceValue;
    const discountedValue =
      isActive && discountRate && discountRate !== '0%'
        ? value * ((100 - +discountRate.slice(0, -1)) / 100)
        : value;

    return discountedValue + objectPrice;
  };

  const baseObjectPrice = +(priceInfo?.cost || 0);
  const objectDiscount =
    cost && typeof cost === 'string' && cost !== '0%' ? (100 - +cost.slice(0, -1)) / 100 : 1;

  const objectPrice = baseObjectPrice * objectDiscount;

  if (priceInfo?.isCaught && priceInfo?.caughtValue && priceInfo.caughtValue !== '0') {
    promo.push(
      calculateDiscount(
        priceInfo.caughtValue,
        currentDiscountGroup.isCaught,
        currentDiscountGroup.caughtValue,
        objectPrice,
      ),
    );
  }

  if (
    priceInfo?.isWithoutNorm &&
    priceInfo?.withoutNormValue &&
    priceInfo.withoutNormValue !== '0'
  ) {
    promo.push(
      calculateDiscount(
        priceInfo.withoutNormValue,
        currentDiscountGroup.isWithoutNorm,
        currentDiscountGroup.withoutNormValue,
        objectPrice,
      ),
    );
  }

  if (priceInfo?.isWithNorm && priceInfo?.withNormValue && priceInfo.withNormValue !== '0') {
    promo.push(
      calculateDiscount(
        priceInfo.withNormValue,
        currentDiscountGroup.isWithNorm,
        currentDiscountGroup.withNormValue,
        objectPrice,
      ),
    );
  }

  if (currentDiscountGroup.customRates && priceInfo?.customRates) {
    currentDiscountGroup.customRates.forEach(cr => {
      const customRateItem = priceInfo.customRates.find(item => item.name === cr.name);
      if (
        customRateItem &&
        customRateItem.checked &&
        customRateItem.value &&
        customRateItem.value !== '0'
      ) {
        promo.push(calculateDiscount(customRateItem.value, cr.checked, cr.value, objectPrice));
      }
    });
  }

  if (cost !== '0%' && cost !== null && objectPrice) {
    const rates = [];
    if (
      priceInfo?.isCaught &&
      priceInfo.caughtValue &&
      priceInfo.caughtValue !== '0' &&
      !currentDiscountGroup?.isCaught
    ) {
      rates.push(priceInfo.caughtValue);
    }
    if (
      priceInfo?.isWithoutNorm &&
      priceInfo.withoutNormValue &&
      priceInfo.withoutNormValue !== '0' &&
      !currentDiscountGroup?.isWithoutNorm
    ) {
      rates.push(priceInfo.withoutNormValue);
    }
    if (
      priceInfo?.isWithNorm &&
      priceInfo.withNormValue &&
      priceInfo.withNormValue !== '0' &&
      !currentDiscountGroup?.isWithNorm
    ) {
      rates.push(priceInfo.withNormValue);
    }

    if (currentDiscountGroup.customRates && priceInfo?.customRates) {
      priceInfo.customRates.forEach(customRate => {
        const discountCustomRate = currentDiscountGroup.customRates.find(
          cr => cr.name === customRate.name,
        );

        if (
          customRate &&
          customRate?.checked &&
          customRate?.value &&
          customRate?.value !== '0' &&
          !discountCustomRate?.checked
        ) {
          rates.push(+customRate.value);
        }
      });
    }

    if (rates.length > 0) {
      const minRate = Math.min(...rates);
      promo.push(objectPrice + minRate);
    }
  }

  const filteredPromo = promo.filter(value => value > 0);

  if (promo.length === 0 && cost && cost !== '0%') {
    filteredPromo.push(objectPrice);
  }

  return filteredPromo.length > 0 ? Math.min(...filteredPromo) : null;
};

export const calculatePriceWithPromotion = calculatePriceWithDiscount;

export const PriceRate = ({
  priceInfo,
  discountInfo,
  promotionInfo,
  checked: defaultChecked = false,
  onChange,
  locationType,
  priceDiscountAction,
  type,
  disabled,
}) => {
  const [checked, setChecked] = useState();
  const [promotion, setPromotion] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [priceValue, setPriceValue] = useState(0);
  const [priceStart, setPriceStart] = useState();
  const [priceEnd, setPriceEnd] = useState();
  const refDiv = useRef();
  const {
    data: { locations, selectedLocationId },
  } = useProfile();

  const { timeZone } = locations.find(location => location.id === selectedLocationId);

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

  const computePriceValue = () => {
    if (locationType === 'FISHING') {
      const priceArray = [];
      const categories = [
        { flag: 'isCaught', value: 'caughtValue' },
        { flag: 'isWithNorm', value: 'withNormValue' },
        { flag: 'isWithoutNorm', value: 'withoutNormValue' },
      ];
      categories.forEach(cat => {
        if (priceInfo?.[cat.flag] && priceInfo?.[cat.value] !== '0' && priceInfo?.[cat.value]) {
          priceArray.push(
            +priceInfo[cat.value] +
              (priceInfo?.cost !== '0' && priceInfo?.cost ? +priceInfo.cost : 0),
          );
        }
      });
      if (priceInfo?.customRates) {
        priceInfo.customRates.forEach(cr => {
          if (cr.checked && cr.value !== '0' && cr.value) {
            priceArray.push(
              +cr.value + (priceInfo?.cost !== '0' && priceInfo?.cost ? +priceInfo.cost : 0),
            );
          }
        });
      }

      const customRatesValues = (priceInfo?.customRates || []).map(cr => {
        if (cr.checked) return Number(cr.value);
      });

      if (
        priceInfo?.cost !== '0' &&
        priceInfo?.cost &&
        !priceInfo?.isCaught &&
        !priceInfo?.isHelp &&
        !priceInfo?.isWithNorm &&
        !priceInfo?.isWithoutNorm &&
        customRatesValues.every(value => value === 0)
      ) {
        priceArray.push(+priceInfo.cost);
      }

      return priceArray.length > 0 ? Math.min(...priceArray) : 0;
    }
    return priceInfo?.cost;
  };

  useEffect(() => {
    setPriceValue(computePriceValue());
  }, [priceInfo, checked]);

  useEffect(() => {
    if (priceDiscountAction === 'action') {
      setPromotion(calculatePriceWithPromotion(promotionInfo, promotionInfo?.cost, priceInfo));
    }
    if (priceDiscountAction === 'discount')
      setDiscount(calculatePriceWithDiscount(discountInfo, discountInfo?.cost, priceInfo));
  }, []);

  // useEffect(() => {
  //   const discountValues = computeAdjustment(discountInfo);
  //   if (discountValues.length > 0) setDiscount(Math.min(...discountValues));
  //   else setDiscount(0);

  //   const promotionValues = computeAdjustment(promotionInfo);
  //   if (promotionValues.length > 0) setPromotion(Math.min(...promotionValues));
  //   else setPromotion(0);
  // }, []);

  useEffect(() => {
    setPriceStart(priceStart || priceInfo?.periodStart);
    setPriceEnd(priceEnd || priceInfo?.periodEnd);
  }, [checked, priceEnd, priceInfo?.periodEnd, priceInfo?.periodStart, priceStart]);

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
            startTime={priceStart || '00:00'}
            endTime={priceEnd || '00:00'}
            typeTime={type}
            promotion={promotion}
            discount={discount}
            priceDiscountAction={priceDiscountAction}
            disabled={disabled}
          />
        </div>
        <Checkbox
          margin
          checked={checked}
          disabled={disabled}
          onChange={handleChange}
          style={{
            margin: '0px',
          }}
        />
      </div>
      {checked && priceDiscountAction === 'price' && (
        <PriceInfo
          locationType={locationType}
          priceInfo={{ ...priceInfo, timeZone }}
          setPriceValue={setPriceValue}
          setPriceStart={setPriceStart}
          setPriceEnd={setPriceEnd}
        />
      )}
      {checked && priceDiscountAction === 'action' && (
        <PromotionInfo
          locationType={locationType}
          setPromotion={setPromotion}
          priceInfo={{ ...priceInfo, timeZone }}
        />
      )}
      {checked && priceDiscountAction === 'discount' && (
        <DiscountInfo
          locationType={locationType}
          setDiscount={setDiscount}
          priceInfo={{ ...priceInfo, timeZone }}
        />
      )}
    </div>
  );
};

export default PriceRate;
