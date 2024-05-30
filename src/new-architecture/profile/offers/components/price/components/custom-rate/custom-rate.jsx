/* eslint-disable no-shadow */
/* eslint-disable no-unused-expressions */
/* eslint-disable unicorn/no-useless-spread */
/* eslint-disable sonarjs/no-duplicate-string */
import React, { useEffect, useMemo, useState } from 'react';
import { useDispatch } from 'react-redux';

import { deleteCustomRates } from '../../../../../../../actions/location';
import { updatePrice } from '../../../../../../../actions/section-price';
import { Picker, PickerInput } from '../../../../../../shared';
import { px } from '../../../../../../utils';
import { useProfile } from '../../../../../hooks';

export const CustomRate = ({ customRate, index }) => {
  const dispatch = useDispatch();
  const [show, setShow] = useState(false);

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

  /* useEffect(() => {
    if (!weekendExtraCharge) setCurrentPriceGroup({ weekendExtraCharge: '0%' });
    if (isHelp === null) setCurrentPriceGroup({ isHelp: false });
    if (isCaught === null) setCurrentPriceGroup({ isCaught: false });
    if (isWithNorm === null) setCurrentPriceGroup({ isWithNorm: false });
    if (isWithoutNorm === null) setCurrentPriceGroup({ isWithoutNorm: false });
  }, []); */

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
            customRates,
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

  console.log('LocationCustomRates', LocationCustomRates);

  return (
    <div className="flex">
      <div className="flex w-full  items-center justify-between ">
        <div
          aria-hidden
          style={{
            width: px(169),
            fontSize: px(15),
            lineHeight: px(20),
          }}
          className="font-normal"
          onClick={() => {
            LocationCustomRates.filter(item => item.name === customRate.name).map(item =>
              dispatch(deleteCustomRates({ id: item.id })),
            );
          }}
        >
          {customRate.name}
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
            onClick={() => {
              setShow(true);
            }}
            onKeyDown={() => {
              setShow(true);
            }}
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
      <PickerInput
        singleItem
        title="Стоимость. Цена"
        show={show}
        onClose={() => setShow(false)}
        onClick={vl =>
          setCurrentPriceGroup({
            ...currentPriceGroup,
            customRates: [
              ...customRates.slice(0, index),
              { name: customRate.name, value: vl },
              ...customRates.slice(index + 1),
            ],
          })
        }
        value={currentPriceGroup.customRates[index]}
        button
        isLine
      />
    </div>
  );
};

export default CustomRate;
