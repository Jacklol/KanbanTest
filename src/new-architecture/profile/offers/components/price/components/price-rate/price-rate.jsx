/* eslint-disable no-restricted-syntax */
/* eslint-disable no-unsafe-optional-chaining */
/* eslint-disable unicorn/no-lonely-if */
/* eslint-disable no-shadow */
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
  const refDiv = useRef();
  const [promotion, setPromotion] = useState(0);
  const [discount, setDiscount] = useState(0);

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

  const [priceValue, setPriceValue] = useState(0);
  const [priceStart, setPriceStart] = useState();
  const [priceEnd, setPriceEnd] = useState();

  useLayoutEffect(() => {
    if (locationType === 'FISHING') {
      const priceArray = [];
      if (priceInfo?.isCaught && priceInfo?.caughtValue !== '0' && priceInfo?.caughtValue)
        priceArray.push(
          +priceInfo.caughtValue +
            (priceInfo?.cost !== '0' && priceInfo?.cost ? +priceInfo?.cost : 0),
        );
      if (priceInfo?.isHelp && priceInfo?.helpValue !== '0' && priceInfo?.helpValue)
        priceArray.push(
          +priceInfo.helpValue +
            (priceInfo?.cost !== '0' && priceInfo?.cost ? +priceInfo?.cost : 0),
        );
      if (priceInfo?.isWithNorm && priceInfo?.withNormValue !== '0' && priceInfo?.withNormValue)
        priceArray.push(
          +priceInfo.withNormValue +
            (priceInfo?.cost !== '0' && priceInfo?.cost ? +priceInfo?.cost : 0),
        );
      if (
        priceInfo?.isWithoutNorm &&
        priceInfo?.withoutNormValue !== '0' &&
        priceInfo?.withoutNormValue
      )
        priceArray.push(
          +priceInfo.withoutNormValue +
            (priceInfo?.cost !== '0' && priceInfo?.cost ? +priceInfo?.cost : 0),
        );
      if (priceInfo?.customRates) {
        for (const cr of priceInfo?.customRates) {
          if (cr.checked && cr?.value !== '0' && cr?.value !== 0)
            priceArray.push(
              +cr?.value + (priceInfo?.cost !== '0' && priceInfo?.cost ? +priceInfo?.cost : 0),
            );
        }
      }
      if (
        priceInfo?.cost !== '0' &&
        priceInfo?.cost &&
        !priceInfo?.isCaught &&
        !priceInfo?.isHelp &&
        !priceInfo?.isWithNorm &&
        !priceInfo?.isWithoutNorm &&
        Math?.min(...priceInfo?.customRates.map(cr => Number(cr.checked && Number(cr.value)))) === 0
      )
        priceArray.push(+priceInfo.cost);
      if (priceArray?.length > 0) setPriceValue(Math.min(...priceArray));
      else setPriceValue(0);
    } else {
      setPriceValue(priceInfo?.cost);
    }
  }, [priceInfo, checked]);

  useEffect(() => {
    if (setDiscount) {
      const promo = [];
      if (priceInfo?.isCaught && priceInfo?.caughtValue !== '0' && priceInfo?.caughtValue) {
        if (
          discountInfo?.isCaught &&
          discountInfo?.caughtValue &&
          discountInfo?.caughtValue !== '0 %'
        ) {
          promo.push(
            +priceInfo.caughtValue * ((100 - +discountInfo?.caughtValue.slice(0, -1)) / 100) +
              (priceInfo?.cost !== '0' && priceInfo?.cost
                ? +priceInfo?.cost *
                  (discountInfo?.cost && discountInfo?.cost !== '0 %'
                    ? (100 - +discountInfo?.cost.slice(0, -1)) / 100
                    : 1)
                : 0),
          );
        } else {
          promo.push(
            +priceInfo.caughtValue +
              (priceInfo?.cost !== '0' && priceInfo?.cost
                ? +priceInfo?.cost *
                  (discountInfo?.cost && discountInfo?.cost !== '0 %'
                    ? (100 - +discountInfo?.cost.slice(0, -1)) / 100
                    : 1)
                : 0),
          );
        }
      }

      if (priceInfo?.isHelp && priceInfo?.helpValue !== '0' && priceInfo?.helpValue) {
        if (discountInfo?.isHelp && discountInfo?.helpValue && discountInfo?.helpValue !== '0 %') {
          promo.push(
            +priceInfo.helpValue * ((100 - +discountInfo?.helpValue.slice(0, -1)) / 100) +
              (priceInfo?.cost !== '0' && priceInfo?.cost
                ? +priceInfo?.cost *
                  (discountInfo?.cost && discountInfo?.cost !== '0 %'
                    ? (100 - +discountInfo?.cost.slice(0, -1)) / 100
                    : 1)
                : 0),
          );
        } else {
          promo.push(
            +priceInfo.helpValue +
              (priceInfo?.cost !== '0' && priceInfo?.cost
                ? +priceInfo?.cost *
                  (discountInfo?.cost && discountInfo?.cost !== '0 %'
                    ? (100 - +discountInfo?.cost.slice(0, -1)) / 100
                    : 1)
                : 0),
          );
        }
      }

      if (
        priceInfo?.isWithoutNorm &&
        priceInfo?.withoutNormValue !== '0' &&
        priceInfo?.withoutNormValue
      ) {
        if (
          discountInfo?.isWithoutNorm &&
          discountInfo?.withoutNormValue &&
          discountInfo?.withoutNormValue !== '0 %'
        ) {
          promo.push(
            +priceInfo.withoutNormValue *
              ((100 - +discountInfo?.withoutNormValue.slice(0, -1)) / 100) +
              (priceInfo?.cost !== '0' && priceInfo?.cost
                ? +priceInfo?.cost *
                  (discountInfo?.cost && discountInfo?.cost !== '0 %'
                    ? (100 - +discountInfo?.cost.slice(0, -1)) / 100
                    : 1)
                : 0),
          );
        } else {
          promo.push(
            +priceInfo.withoutNormValue +
              (priceInfo?.cost !== '0' && priceInfo?.cost
                ? +priceInfo?.cost *
                  (discountInfo?.cost && discountInfo?.cost !== '0 %'
                    ? (100 - +discountInfo?.cost.slice(0, -1)) / 100
                    : 1)
                : 0),
          );
        }
      }

      if (priceInfo?.isWithNorm && priceInfo?.withNormValue !== '0' && priceInfo?.withNormValue) {
        if (
          discountInfo?.isWithNorm &&
          discountInfo?.withNormValue &&
          discountInfo?.withNormValue !== '0 %'
        ) {
          promo.push(
            +priceInfo.withNormValue * ((100 - +discountInfo?.withNormValue.slice(0, -1)) / 100) +
              (priceInfo?.cost !== '0' && priceInfo?.cost
                ? +priceInfo?.cost *
                  (discountInfo?.cost && discountInfo?.cost !== '0 %'
                    ? (100 - +discountInfo?.cost.slice(0, -1)) / 100
                    : 1)
                : 0),
          );
        } else {
          promo.push(
            +priceInfo.withNormValue +
              (priceInfo?.cost !== '0' && priceInfo?.cost
                ? +priceInfo?.cost *
                  (discountInfo?.cost && discountInfo?.cost !== '0 %'
                    ? (100 - +discountInfo?.cost.slice(0, -1)) / 100
                    : 1)
                : 0),
          );
        }
      }

      if (discountInfo?.customRates) {
        for (const cr of discountInfo?.customRates) {
          if (
            priceInfo?.customRates?.find(item => item.name === cr.name)?.checked &&
            priceInfo?.customRates?.find(item => item.name === cr.name)?.value !== '0' &&
            priceInfo?.customRates?.find(item => item.name === cr.name)?.value
          ) {
            if (cr.checked && cr.value && cr.value !== '0 %') {
              promo.push(
                +priceInfo?.customRates?.find(item => item.name === cr.name)?.value *
                  ((100 - +cr.value.slice(0, -1)) / 100) +
                  (priceInfo?.cost !== '0' && priceInfo?.cost
                    ? +priceInfo?.cost *
                      (discountInfo?.cost && discountInfo?.cost !== '0 %'
                        ? (100 - +discountInfo?.cost.slice(0, -1)) / 100
                        : 1)
                    : 0),
              );
            } else {
              promo.push(
                +priceInfo?.customRates?.find(item => item.name === cr.name)?.value +
                  (priceInfo?.cost !== '0' && priceInfo?.cost
                    ? +priceInfo?.cost *
                      (discountInfo?.cost && discountInfo?.cost !== '0 %'
                        ? (100 - +discountInfo?.cost.slice(0, -1)) / 100
                        : 1)
                    : 0),
              );
            }
          }
        }
      }

      if (
        priceInfo?.cost !== '0' &&
        priceInfo?.cost &&
        !priceInfo?.isCaught &&
        !priceInfo?.isHelp &&
        !priceInfo?.isWithNorm &&
        !priceInfo?.isWithoutNorm &&
        // проверить
        Math?.min(...priceInfo?.customRates.map(cr => Number(cr.checked && Number(cr.value)))) === 0
      ) {
        if (discountInfo?.cost && discountInfo?.cost !== '0 %') {
          promo.push(+priceInfo.cost * ((100 - +discountInfo?.cost.slice(0, -1)) / 100));
        } else {
          promo.push(+priceInfo.cost);
        }
      }

      if (promo?.length > 0) setDiscount(Math.min(...promo));
      else setDiscount(0);
    }

    if (setPromotion) {
      const promo = [];
      if (priceInfo?.isCaught && priceInfo?.caughtValue !== '0' && priceInfo?.caughtValue) {
        if (
          promotionInfo?.isCaught &&
          promotionInfo?.caughtValue &&
          promotionInfo?.caughtValue !== '0 %'
        ) {
          promo.push(
            +priceInfo.caughtValue * ((100 - +promotionInfo?.caughtValue.slice(0, -1)) / 100) +
              (priceInfo?.cost !== '0' && priceInfo?.cost
                ? +priceInfo?.cost *
                  (promotionInfo?.cost && promotionInfo?.cost !== '0 %'
                    ? (100 - +promotionInfo?.cost.slice(0, -1)) / 100
                    : 1)
                : 0),
          );
        } else {
          promo.push(
            +priceInfo.caughtValue +
              (priceInfo?.cost !== '0' && priceInfo?.cost
                ? +priceInfo?.cost *
                  (promotionInfo?.cost && promotionInfo?.cost !== '0 %'
                    ? (100 - +promotionInfo?.cost.slice(0, -1)) / 100
                    : 1)
                : 0),
          );
        }
      }

      if (priceInfo?.isHelp && priceInfo?.helpValue !== '0' && priceInfo?.helpValue) {
        if (
          promotionInfo?.isHelp &&
          promotionInfo?.helpValue &&
          promotionInfo?.helpValue !== '0 %'
        ) {
          promo.push(
            +priceInfo.helpValue * ((100 - +promotionInfo?.helpValue.slice(0, -1)) / 100) +
              (priceInfo?.cost !== '0' && priceInfo?.cost
                ? +priceInfo?.cost *
                  (promotionInfo?.cost && promotionInfo?.cost !== '0 %'
                    ? (100 - +promotionInfo?.cost.slice(0, -1)) / 100
                    : 1)
                : 0),
          );
        } else {
          promo.push(
            +priceInfo.helpValue +
              (priceInfo?.cost !== '0' && priceInfo?.cost
                ? +priceInfo?.cost *
                  (promotionInfo?.cost && promotionInfo?.cost !== '0 %'
                    ? (100 - +promotionInfo?.cost.slice(0, -1)) / 100
                    : 1)
                : 0),
          );
        }
      }

      if (
        priceInfo?.isWithoutNorm &&
        priceInfo?.withoutNormValue !== '0' &&
        priceInfo?.withoutNormValue
      ) {
        if (
          promotionInfo?.isWithoutNorm &&
          promotionInfo?.withoutNormValue &&
          promotionInfo?.withoutNormValue !== '0 %'
        ) {
          promo.push(
            +priceInfo.withoutNormValue *
              ((100 - +promotionInfo?.withoutNormValue.slice(0, -1)) / 100) +
              (priceInfo?.cost !== '0' && priceInfo?.cost
                ? +priceInfo?.cost *
                  (promotionInfo?.cost && promotionInfo?.cost !== '0 %'
                    ? (100 - +promotionInfo?.cost.slice(0, -1)) / 100
                    : 1)
                : 0),
          );
        } else {
          promo.push(
            +priceInfo.withoutNormValue +
              (priceInfo?.cost !== '0' && priceInfo?.cost
                ? +priceInfo?.cost *
                  (promotionInfo?.cost && promotionInfo?.cost !== '0 %'
                    ? (100 - +promotionInfo?.cost.slice(0, -1)) / 100
                    : 1)
                : 0),
          );
        }
      }

      if (priceInfo?.isWithNorm && priceInfo?.withNormValue !== '0' && priceInfo?.withNormValue) {
        if (
          promotionInfo?.isWithNorm &&
          promotionInfo?.withNormValue &&
          promotionInfo?.withNormValue !== '0 %'
        ) {
          promo.push(
            +priceInfo.withNormValue * ((100 - +promotionInfo?.withNormValue.slice(0, -1)) / 100) +
              (priceInfo?.cost !== '0' && priceInfo?.cost
                ? +priceInfo?.cost *
                  (promotionInfo?.cost && promotionInfo?.cost !== '0 %'
                    ? (100 - +promotionInfo?.cost.slice(0, -1)) / 100
                    : 1)
                : 0),
          );
        } else {
          promo.push(
            +priceInfo.withNormValue +
              (priceInfo?.cost !== '0' && priceInfo?.cost
                ? +priceInfo?.cost *
                  (promotionInfo?.cost && promotionInfo?.cost !== '0 %'
                    ? (100 - +promotionInfo?.cost.slice(0, -1)) / 100
                    : 1)
                : 0),
          );
        }
      }

      if (promotionInfo?.customRates) {
        for (const cr of promotionInfo?.customRates) {
          if (
            priceInfo?.customRates?.find(item => item.name === cr.name)?.checked &&
            priceInfo?.customRates?.find(item => item.name === cr.name)?.value !== '0' &&
            priceInfo?.customRates?.find(item => item.name === cr.name)?.value
          ) {
            if (cr.checked && cr.value && cr.value !== '0 %') {
              promo.push(
                +priceInfo?.customRates?.find(item => item.name === cr.name)?.value *
                  ((100 - +cr.value.slice(0, -1)) / 100) +
                  (priceInfo?.cost !== '0' && priceInfo?.cost
                    ? +priceInfo?.cost *
                      (promotionInfo?.cost && promotionInfo?.cost !== '0 %'
                        ? (100 - +promotionInfo?.cost.slice(0, -1)) / 100
                        : 1)
                    : 0),
              );
            } else {
              promo.push(
                +priceInfo?.customRates?.find(item => item.name === cr.name)?.value +
                  (priceInfo?.cost !== '0' && priceInfo?.cost
                    ? +priceInfo?.cost *
                      (promotionInfo?.cost && promotionInfo?.cost !== '0 %'
                        ? (100 - +promotionInfo?.cost.slice(0, -1)) / 100
                        : 1)
                    : 0),
              );
            }
          }
        }
      }

      if (
        priceInfo?.cost !== '0' &&
        priceInfo?.cost &&
        !priceInfo?.isCaught &&
        !priceInfo?.isHelp &&
        !priceInfo?.isWithNorm &&
        !priceInfo?.isWithoutNorm &&
        // проверить
        Math?.min(...priceInfo?.customRates.map(cr => Number(cr.checked && Number(cr.value)))) === 0
      ) {
        if (promotionInfo?.cost && promotionInfo?.cost !== '0 %') {
          promo.push(+priceInfo.cost * ((100 - +promotionInfo?.cost.slice(0, -1)) / 100));
        } else {
          promo.push(+priceInfo.cost);
        }
      }

      if (promo?.length > 0) setPromotion(Math.min(...promo));
      else setPromotion(0);
    }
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
