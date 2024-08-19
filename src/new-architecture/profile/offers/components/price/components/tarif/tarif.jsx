/* eslint-disable no-shadow */
import React, { useEffect, useLayoutEffect, useState } from 'react';
import { useDispatch } from 'react-redux';

import { updatePrice } from '../../../../../../../actions/section-price';
import { updatePromotion } from '../../../../../../../actions/section-promotion';
import { Picker } from '../../../../../../shared';
import { px } from '../../../../../../utils';
import { useProfile } from '../../../../../hooks';
import { periodData } from '../../../../constants/picker-data';
import { PriceInfo } from '../price-info';

export const Tarif = ({ locationType }) => {
  const [showStartPeriodPicker, setShowStartPeriodPicker] = useState(false);
  const [showEndPeriodPicker, setShowEndPeriodPicker] = useState(false);
  const dispatch = useDispatch();

  const {
    data: { currentPriceGroup, currentPromotionGroup },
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
    // caughtReleaseChecked,
  } = currentPriceGroup || {};

  useEffect(() => {
    if (currentPriceGroup)
      dispatch(
        updatePrice({
          data: {
            // caughtReleaseChecked,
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
            cost: cost === null ? '0' : cost,
            objectCheckoutPenalty,
            objectWeekendExtraCharge,
            objectCheckoutTimeLimit,
            sectionGroupId,
          },
          id: currentPriceGroup.id,
        }),
      );
  }, [currentPriceGroup]);

  /* useEffect(() => {
    if (currentPromotionGroup)
      dispatch(
        updatePromotion({
          data: {
            // caughtReleaseChecked,
            id,
            type,
            periodStart,
            periodEnd,
            rate,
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
  }, [currentPromotionGroup]); */

  return (
    <div
      className="flex flex-col"
      style={{
        gap: px(10),
      }}
    >
      <div>
        <p style={{ fontSize: px(20), lineHeight: px(26) }} className="font-normal">
          Период
        </p>
        <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
          Указать время работы
        </p>
      </div>
      <div
        style={{
          gap: px(36),
        }}
        className="flex"
      >
        <div
          style={{
            width: px(139),
          }}
          className="flex flex-col"
        >
          <Picker // TODO
            singleItem
            title="Период. Время"
            show={showStartPeriodPicker}
            onClose={() => setShowStartPeriodPicker(false)}
            data={{
              periodStart: periodData.period,
            }}
            onChange={({ periodStart }) => setCurrentPriceGroup({ periodStart })}
            value={{
              periodStart,
            }}
            button
            isLine
          />
          <Picker // TODO
            singleItem
            title="Период. Время"
            show={showEndPeriodPicker}
            onClose={() => setShowEndPeriodPicker(false)}
            data={{
              periodEnd: periodData.period,
            }}
            onChange={({ periodEnd }) => setCurrentPriceGroup({ periodEnd })}
            value={{
              periodEnd,
            }}
            button
            isLine
          />
          <p
            style={{
              fontSize: px(15),
              lineHeight: px(20),
            }}
            className="font-normal  opacity-50"
          >
            Начало периода
          </p>

          <div
            style={{
              gap: px(10),
            }}
            className="flex flex-row"
          >
            <div>
              <p
                style={{
                  fontSize: px(15),
                  lineHeight: px(20),
                  paddingBottom: px(13),
                }}
                className="font-normal  opacity-50"
              >
                Время
              </p>

              <div
                style={{
                  fontSize: px(20),
                  lineHeight: px(26),
                }}
                className="font-normal text-black"
                onClick={() => setShowStartPeriodPicker(true)}
                onKeyDown={() => setShowStartPeriodPicker(true)}
              >
                {periodStart || '00:00'}
              </div>
              <hr
                className="text-black opacity-30"
                style={{
                  marginTop: px(5),
                }}
              />
            </div>
          </div>
        </div>

        <div
          style={{
            width: px(139),
          }}
          className="flex flex-col"
        >
          <p
            style={{
              fontSize: px(15),
              lineHeight: px(20),
            }}
            className="font-normal  opacity-50"
          >
            Конец периода
          </p>

          <div
            style={{
              gap: px(10),
            }}
            className="flex flex-row"
          >
            <div>
              <p
                style={{
                  fontSize: px(15),
                  lineHeight: px(20),
                  paddingBottom: px(13),
                }}
                className="font-normal  opacity-50"
              >
                Время
              </p>

              <div
                style={{
                  fontSize: px(20),
                  lineHeight: px(26),
                }}
                className="font-normal text-black"
                onClick={() => setShowEndPeriodPicker(true)}
                onKeyDown={() => setShowEndPeriodPicker(true)}
              >
                {periodEnd || '00:00'}
              </div>
              <hr
                className="text-black opacity-30"
                style={{
                  marginTop: px(5),
                }}
              />
            </div>
          </div>
        </div>
      </div>
      <PriceInfo locationType={locationType} />
      {/* <PromotionData locationType={locationType} /> */}
    </div>
  );
};

export default Tarif;
