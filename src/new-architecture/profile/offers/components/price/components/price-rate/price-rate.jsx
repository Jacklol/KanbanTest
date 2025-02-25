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

  const calculateDiscount = (
    priceValue,
    isActive,
    discountRate,
    baseCostValue,
    costDiscountRate,
  ) => {
    const value = +priceValue;

    const costValue =
      baseCostValue !== '0' && baseCostValue
        ? +baseCostValue *
          (costDiscountRate && costDiscountRate !== '0%'
            ? (100 - +costDiscountRate.slice(0, -1)) / 100
            : 1)
        : 0;
    const discountedValue =
      isActive && discountRate && discountRate !== '0%'
        ? value * ((100 - +discountRate.slice(0, -1)) / 100)
        : value;

    return discountedValue + costValue;
  };

  // Поймал - отпусти
  if (priceInfo?.isCaught && priceInfo?.caughtValue && priceInfo.caughtValue !== '0') {
    promo.push(
      calculateDiscount(
        priceInfo.caughtValue,
        currentDiscountGroup.isCaught,
        currentDiscountGroup.caughtValue,
        priceInfo.cost,
        cost,
      ),
    );
  }

  // // Помощник
  // if (priceInfo?.isHelp && priceInfo?.helpValue && priceInfo.helpValue !== '0') {
  //   promo.push(
  //     calculateDiscount(
  //       priceInfo.helpValue,
  //       currentDiscountGroup.isHelp,
  //       currentDiscountGroup.helpValue,
  //       priceInfo.cost,
  //       cost,
  //     ),
  //   );
  // }

  // Без нормы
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
        priceInfo.cost,
        cost,
      ),
    );
  }

  // С нормой
  if (priceInfo?.isWithNorm && priceInfo?.withNormValue && priceInfo.withNormValue !== '0') {
    promo.push(
      calculateDiscount(
        priceInfo.withNormValue,
        currentDiscountGroup.isWithNorm,
        currentDiscountGroup.withNormValue,
        priceInfo.cost,
        cost,
      ),
    );
  }

  // Custom rates
  if (currentDiscountGroup.customRates && priceInfo?.customRates) {
    currentDiscountGroup.customRates.forEach(cr => {
      const customRateItem = priceInfo.customRates.find(item => item.name === cr.name);
      if (
        customRateItem &&
        customRateItem.checked &&
        customRateItem.value &&
        customRateItem.value !== '0'
      ) {
        promo.push(
          calculateDiscount(customRateItem.value, cr.checked, cr.value, priceInfo.cost, cost),
        );
      }
    });
  }

  const customRatesValues = (priceInfo?.customRates || []).map(cr =>
    Number(cr.checked && Number(cr.value)),
  );

  if (
    priceInfo?.cost &&
    priceInfo.cost !== '0' &&
    !priceInfo?.isCaught &&
    !priceInfo?.isHelp &&
    !priceInfo?.isWithNorm &&
    !priceInfo?.isWithoutNorm &&
    customRatesValues.every(value => value === 0)
  ) {
    const baseCost = +priceInfo.cost;
    const costFactor = cost && cost !== '0%' ? (100 - +cost.slice(0, -1)) / 100 : 1;
    promo.push(baseCost * costFactor);
  }

  return promo.length > 0 ? Math.min(...promo) : 0;
};

export const calculatePriceWithPromotion = (
  currentPromotionGroup,
  promotionPercentage,
  priceInfo,
) => {
  const promo = [];

  const getCostContribution = () => {
    if (priceInfo?.cost && priceInfo.cost !== '0') {
      return (
        +priceInfo.cost *
        (promotionPercentage && promotionPercentage !== '0%'
          ? (100 - +promotionPercentage.slice(0, -1)) / 100
          : 1)
      );
    }
    return 0;
  };

  const computeValue = (value, activeFlag, discountValue) => {
    const base = +value;
    const costContribution = getCostContribution();
    return activeFlag && discountValue && discountValue !== '0%'
      ? base * ((100 - +discountValue.slice(0, -1)) / 100) + costContribution
      : base + costContribution;
  };

  if (priceInfo?.isCaught && priceInfo.caughtValue && priceInfo.caughtValue !== '0') {
    promo.push(
      computeValue(
        priceInfo.caughtValue,
        currentPromotionGroup.isCaught,
        currentPromotionGroup.caughtValue,
      ),
    );
  }

  // if (priceInfo?.isHelp && priceInfo.helpValue && priceInfo.helpValue !== '0') {
  //   promo.push(
  //     computeValue(
  //       priceInfo.helpValue,
  //       currentPromotionGroup.isHelp,
  //       currentPromotionGroup.helpValue,
  //     ),
  //   );
  // }

  if (
    priceInfo?.isWithoutNorm &&
    priceInfo.withoutNormValue &&
    priceInfo.withoutNormValue !== '0'
  ) {
    promo.push(
      computeValue(
        priceInfo.withoutNormValue,
        currentPromotionGroup.isWithoutNorm,
        currentPromotionGroup.withoutNormValue,
      ),
    );
  }

  if (priceInfo?.isWithNorm && priceInfo.withNormValue && priceInfo.withNormValue !== '0') {
    promo.push(
      computeValue(
        priceInfo.withNormValue,
        currentPromotionGroup.isWithNorm,
        currentPromotionGroup.withNormValue,
      ),
    );
  }

  if (currentPromotionGroup?.customRates) {
    currentPromotionGroup.customRates.forEach(cr => {
      const priceCustomRate = priceInfo?.customRates?.find(item => item.name === cr.name);
      if (priceCustomRate?.checked && priceCustomRate.value && priceCustomRate.value !== '0') {
        promo.push(computeValue(priceCustomRate.value, cr.checked, cr.value));
      }
    });
  }

  const customRatesValues = (currentPromotionGroup?.customRates || []).map(cr => {
    if (cr.checked) return Number(cr.value);
  });

  if (
    priceInfo?.cost &&
    priceInfo.cost !== '0' &&
    !priceInfo?.isCaught &&
    !priceInfo?.isHelp &&
    !priceInfo?.isWithNorm &&
    !priceInfo?.isWithoutNorm &&
    customRatesValues.every(value => value === 0)
  ) {
    const baseCost = +priceInfo.cost;
    promo.push(
      promotionPercentage && promotionPercentage !== '0%'
        ? baseCost * ((100 - +promotionPercentage.slice(0, -1)) / 100)
        : baseCost,
    );
  }

  return promo.length > 0 ? Math.min(...promo) : 0;
};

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

  const computeAdjustment = info => {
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
        // { flag: 'isHelp', value: 'helpValue' },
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

      console.log('priceArray', priceArray.length > 0 ? Math.min(...priceArray) : 0);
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
