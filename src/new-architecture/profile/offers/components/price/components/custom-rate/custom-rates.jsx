/* eslint-disable no-shadow */
/* eslint-disable no-unused-expressions */
/* eslint-disable unicorn/no-useless-spread */
/* eslint-disable sonarjs/no-duplicate-string */
import React, { useEffect, useMemo, useState } from 'react';
import { useDispatch } from 'react-redux';

import { updatePrice } from '../../../../../../../actions/section-price';
import { Picker, PickerInput } from '../../../../../../shared';
import { px } from '../../../../../../utils';
import { useProfile } from '../../../../../hooks';

export const PriceInfo = ({ locationType, setPriceValue, setPriceStart, setPriceEnd }) => {
  const dispatch = useDispatch();

  const {
    data: { locations, selectedLocationId, currentPriceGroup },
    setData: setProfile,
    updateFunction: updateProfile,
  } = useProfile();

  const LocationCustomRates = useMemo(
    () =>
      locations?.find(location => location.id === selectedLocationId)?.customRates ||
      locations[0]?.customRates,
    [locations, selectedLocationId, useProfile],
  );

  const setCurrentPriceGroup = fields =>
    setProfile({
      currentPriceGroup: {
        ...currentPriceGroup,
        ...fields,
      },
    });

  const {
    caughtValue,
    damagePenalty,
    deposit,
    helpValue,
    isCaught,
    isHelp,
    isWithNorm,
    isWithoutNorm,
    withNormValue,
    withoutNormValue,
    id,
    type,
    periodStart,
    periodEnd,
    weekendExtraCharge,
    checkoutPenalty,
    checkoutTimeLimit,
    cost,
    objectCheckoutPenalty,
    objectWeekendExtraCharge,
    objectCheckoutTimeLimit,
    sectionGroupId,
    customRates,
  } = currentPriceGroup || {};

  const currentCustomRates = useMemo(
    () => LocationCustomRates.filter(cr => cr.type === type),
    [(LocationCustomRates, type)],
  );

  console.log(customRates);

  useEffect(() => {
    if (!weekendExtraCharge) setCurrentPriceGroup({ weekendExtraCharge: '0%' });
    if (isHelp === null) setCurrentPriceGroup({ isHelp: false });
    if (isCaught === null) setCurrentPriceGroup({ isCaught: false });
    if (isWithNorm === null) setCurrentPriceGroup({ isWithNorm: false });
    if (isWithoutNorm === null) setCurrentPriceGroup({ isWithoutNorm: false });
  }, []);

  useEffect(() => {
    if (currentPriceGroup)
      dispatch(
        updatePrice({
          data: {
            caughtValue,
            damagePenalty,
            deposit,
            helpValue,
            isCaught,
            isHelp,
            isWithNorm,
            isWithoutNorm,
            withNormValue,
            withoutNormValue,
            id,
            type,
            periodStart,
            periodEnd,
            weekendExtraCharge,
            checkoutPenalty,
            checkoutTimeLimit,
            cost,
            objectCheckoutPenalty,
            objectWeekendExtraCharge,
            objectCheckoutTimeLimit,
            sectionGroupId,
          },
          id: currentPriceGroup.id,
        }),
      );
    setTimeout(() => updateProfile(), 100);
  }, [currentPriceGroup]);

  useEffect(() => {
    setProfile({
      currentPriceGroup: {
        ...currentPriceGroup,
      },
    });
  }, []);

  useEffect(() => {
    if (caughtValue === '0' || caughtValue === '') setCurrentPriceGroup({ isCaught: false });
    if (withNormValue === '0' || withNormValue === '') setCurrentPriceGroup({ isWithNorm: false });
    if (withoutNormValue === '0' || withoutNormValue === '')
      setCurrentPriceGroup({ isWithoutNorm: false });
    if (helpValue === '0' || helpValue === '') setCurrentPriceGroup({ isHelp: false });
  }, [caughtValue, withNormValue, withoutNormValue, helpValue]);

  useEffect(() => {
    if (locationType === 'FISHING') {
      const priceArray = [];
      if (isCaught && caughtValue !== '0' && caughtValue) priceArray.push(+caughtValue);
      if (isHelp && helpValue !== '0' && helpValue) priceArray.push(+helpValue);
      if (isWithNorm && withNormValue !== '0' && withNormValue) priceArray.push(+withNormValue);
      if (isWithoutNorm && withoutNormValue !== '0' && withoutNormValue)
        priceArray.push(+withoutNormValue);
      if (cost !== '0' && cost) priceArray.push(+cost);
      if (priceArray.length > 0) setPriceValue(Math.min(...priceArray));
      else setPriceValue(0);
    } else {
      setPriceValue(cost);
    }
  }, [
    caughtValue,
    withNormValue,
    withoutNormValue,
    helpValue,
    cost,
    isCaught,
    isHelp,
    isWithNorm,
    isWithoutNorm,
  ]);

  useEffect(() => {
    setPriceStart(periodStart);
    setPriceEnd(periodEnd);
  }, [periodStart, periodEnd]);

  return (
    <div className="flex">
      <div className="flex w-full  items-center justify-between ">
        <div
          style={{
            width: px(169),
            fontSize: px(15),
            lineHeight: px(20),
          }}
          className="font-normal"
        >
          {item.name}
        </div>
        <div
          style={{
            width: px(121),
          }}
          className="flex items-center justify-between"
        >
          <div
            aria-hidden
            className={` cursor-pointer ${'border-[1px] border-solid border-[#000] bg-white'}`}
            style={{
              width: px(17),
              height: px(17),
            }}
          />
          <div
            style={{
              fontSize: px(20),
              lineHeight: px(26),
            }}
            className="font-normal"
          >
            0
          </div>
        </div>
      </div>
    </div>
  );
};

export default PriceInfo;
