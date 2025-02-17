/* eslint-disable unicorn/no-array-for-each */
import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';

import { Checkbox, TariffCard } from '../../../../../../../components';
import { px } from '../../../../../../utils';
import { useProfile } from '../../../../../hooks';
import { DiscountInfo } from '../discount-info';
import { PriceInfo } from '../price-info';
import { PromotionInfo } from '../promotion-info';

export const PriceRate = ({
  promotionGroup,
  discountGroup,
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
  const [promotion, setPromotion] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [priceValue, setPriceValue] = useState(0);
  const [priceStart, setPriceStart] = useState();
  const [priceEnd, setPriceEnd] = useState();
  const refDiv = useRef();
  const { updateFunction: updateProfile } = useProfile();

  useEffect(() => {
    updateProfile();
  }, [promotion]);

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

  const computeAdjustedPrice = (val, cost, specificRate, overallRate) => {
    const specificMultiplier =
      specificRate && specificRate !== '0 %' ? (100 - +specificRate.slice(0, -1)) / 100 : 1;
    const costMultiplier =
      cost !== '0' && cost
        ? overallRate && overallRate !== '0 %'
          ? (100 - +overallRate.slice(0, -1)) / 100
          : 1
        : 0;
    return +val * specificMultiplier + (cost !== '0' && cost ? +cost * costMultiplier : 0);
  };

  const processCustomRates = (priceRates, infoRates, overallRate, cost) => {
    const results = [];
    if (infoRates) {
      infoRates.forEach(cr => {
        const priceCr = priceRates?.find(item => item.name === cr.name);
        if (priceCr && priceCr.checked && priceCr.value !== '0' && priceCr.value) {
          const multiplier =
            cr.checked && cr.value && cr.value !== '0 %' ? (100 - +cr.value.slice(0, -1)) / 100 : 1;
          const costMultiplier =
            cost !== '0' && cost
              ? overallRate && overallRate !== '0 %'
                ? (100 - +overallRate.slice(0, -1)) / 100
                : 1
              : 0;
          results.push(
            +priceCr.value * multiplier + (cost !== '0' && cost ? +cost * costMultiplier : 0),
          );
        }
      });
    }
    return results;
  };

  const computeAdjustment = (priceInfo, info) => {
    const results = [];
    const categories = [
      { flag: 'isCaught', value: 'caughtValue', infoKey: 'caughtValue' },
      { flag: 'isHelp', value: 'helpValue', infoKey: 'helpValue' },
      { flag: 'isWithoutNorm', value: 'withoutNormValue', infoKey: 'withoutNormValue' },
      { flag: 'isWithNorm', value: 'withNormValue', infoKey: 'withNormValue' },
    ];
    categories.forEach(cat => {
      if (priceInfo?.[cat.flag] && priceInfo?.[cat.value] !== '0' && priceInfo?.[cat.value]) {
        const specificRate =
          info?.[cat.infoKey] && info[cat.infoKey] !== '0 %' ? info[cat.infoKey] : undefined;
        results.push(
          computeAdjustedPrice(priceInfo[cat.value], priceInfo?.cost, specificRate, info?.cost),
        );
      }
    });
    results.push(
      ...processCustomRates(priceInfo?.customRates, info?.customRates, info?.cost, priceInfo?.cost),
    );
    if (
      priceInfo?.cost !== '0' &&
      priceInfo?.cost &&
      !priceInfo?.isCaught &&
      !priceInfo?.isHelp &&
      !priceInfo?.isWithNorm &&
      !priceInfo?.isWithoutNorm &&
      Math.min(
        ...(priceInfo?.customRates?.map(cr => Number(cr.checked && Number(cr.value))) || [
          Number.POSITIVE_INFINITY,
        ]),
      ) === 0
    ) {
      results.push(
        +priceInfo.cost *
          (info?.cost && info.cost !== '0 %' ? (100 - +info.cost.slice(0, -1)) / 100 : 1),
      );
    }
    return results;
  };

  const computePriceValue = () => {
    if (locationType === 'FISHING') {
      const priceArray = [];
      const categories = [
        { flag: 'isCaught', value: 'caughtValue' },
        { flag: 'isHelp', value: 'helpValue' },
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
      if (
        priceInfo?.cost !== '0' &&
        priceInfo?.cost &&
        !priceInfo?.isCaught &&
        !priceInfo?.isHelp &&
        !priceInfo?.isWithNorm &&
        !priceInfo?.isWithoutNorm &&
        Math.min(
          ...(priceInfo?.customRates?.map(cr => Number(cr.checked && Number(cr.value))) || [
            Number.POSITIVE_INFINITY,
          ]),
        ) === 0
      ) {
        priceArray.push(+priceInfo.cost);
      }
      return priceArray.length > 0 ? Math.min(...priceArray) : 0;
    }
    return priceInfo?.cost;
  };

  useLayoutEffect(() => {
    setPriceValue(computePriceValue());
  }, [priceInfo, checked]);

  useEffect(() => {
    const discountValues = computeAdjustment(priceInfo, discountInfo);
    if (discountValues.length > 0) setDiscount(Math.min(...discountValues));
    else setDiscount(0);

    const promotionValues = computeAdjustment(priceInfo, promotionInfo);
    if (promotionValues.length > 0) setPromotion(Math.min(...promotionValues));
    else setPromotion(0);

    setTimeout(() => updateProfile(), 100);
  }, []);

  useEffect(() => {
    setPriceStart(priceStart || priceInfo?.periodStart);
    setPriceEnd(priceEnd || priceInfo?.periodEnd);
  }, [checked]);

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
          setPriceStart={setPriceStart}
          setPriceEnd={setPriceEnd}
        />
      )}
      {checked && priceDiscountAction === 'action' && (
        <PromotionInfo
          locationType={locationType}
          setPromotion={setPromotion}
          priceInfo={priceInfo}
        />
      )}
      {checked && priceDiscountAction === 'discount' && (
        <DiscountInfo
          locationType={locationType}
          setPromotion={setDiscount}
          priceInfo={priceInfo}
        />
      )}
    </div>
  );
};

export default PriceRate;
