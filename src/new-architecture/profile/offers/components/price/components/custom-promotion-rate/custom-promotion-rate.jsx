import React, { useEffect, useMemo, useState } from 'react';
import { useDispatch } from 'react-redux';

import { updatePromotion } from '../../../../../../../actions/section-promotion';
import { interestData } from '../../../../../../../constants/Component/date-picker';
import { Picker } from '../../../../../../shared';
import { px } from '../../../../../../utils';
import { useProfile } from '../../../../../hooks';

export const CustomPromotionRate = ({ customRate, index }) => {
  const dispatch = useDispatch();
  const [show, setShow] = useState(false);

  const {
    data: { currentPromotionGroup },
    setData: setProfile,
  } = useProfile();

  const setCurrentPriceGroup = fields =>
    setProfile({
      currentPromotionGroup: {
        ...currentPromotionGroup,
        ...fields,
      },
    });

  const {
    id,
    type,
    periodStart,
    periodEnd,
    isCaught,
    caughtValue,
    isWithoutNorm,
    withoutNormValue,
    isWithNorm,
    withNormValue,
    isHelp,
    helpValue,
    cost,
    objectPeriodStart,
    objectperiodEnd,
    sectionGroupId,
    customRates,
  } = currentPromotionGroup || {};

  useEffect(() => {
    if (customRates?.[index]?.value === '0%' || customRates?.[index]?.value === '') {
      setCurrentPriceGroup({
        ...currentPromotionGroup,
        customRates: [
          ...customRates.slice(0, index),
          {
            customRateId: customRate.id,
            name: customRate.name,
            value: customRates?.[index]?.value,
            checked: false,
          },
          ...customRates.slice(index + 1),
        ],
      });
    }
  }, [customRates?.[index]?.value]);

  useEffect(() => {
    if (currentPromotionGroup)
      dispatch(
        updatePromotion({
          data: {
            id,
            type,
            periodStart,
            periodEnd,
            isCaught,
            caughtValue,
            isWithoutNorm,
            withoutNormValue,
            isWithNorm,
            withNormValue,
            isHelp,
            helpValue,
            cost,
            objectPeriodStart,
            objectperiodEnd,
            sectionGroupId,
            customRates,
          },
          id: currentPromotionGroup.id,
        }),
      );
  }, [currentPromotionGroup]);

  useEffect(() => {
    setProfile({
      currentPromotionGroup: {
        ...currentPromotionGroup,
      },
    });
  }, []);

  /* console.log('customRate', customRate);
  console.log('index', index);
  console.log('customRates', customRates);
  console.log('currentPriceGroup', currentPriceGroup); */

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
          {customRate?.name}
        </div>
        <div
          style={{
            width: px(121),
          }}
          className="flex items-center justify-between"
        >
          <div
            aria-hidden
            onClick={() => {
              if (customRates?.[index]?.value !== 0 && customRates?.[index]?.value !== '')
                setCurrentPriceGroup({
                  ...currentPromotionGroup,
                  customRates: [
                    ...customRates.slice(0, index),
                    {
                      customRateId: customRate.id,
                      name: customRate.name,
                      value: customRates?.[index]?.value,
                      checked: !customRates?.[index]?.checked,
                    },
                    ...customRates.slice(index + 1),
                  ],
                });
            }}
            className={`cursor-pointer ${customRates?.[index]?.checked ? 'bg-[#0a84fe]' : 'border-[1px] border-solid border-[#000] bg-white'}`}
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
              color:
                customRates?.[index]?.value && customRates?.[index]?.value !== '0%'
                  ? '#0a84fe'
                  : 'black',
            }}
            className="font-normal"
          >
            {customRates?.[index]?.value || '0%'}
          </div>
        </div>
      </div>
      <Picker
        singleItem
        title="Скидка"
        show={show}
        onClose={() => setShow(false)}
        data={{
          vl: interestData.interest,
        }}
        onChange={({ vl }) =>
          setCurrentPriceGroup({
            ...currentPromotionGroup,
            customRates: [
              ...customRates.slice(0, index),
              {
                customRateId: customRate.id,
                name: customRate.name,
                value: vl,
                checked: customRates?.[index]?.checked,
              },
              ...customRates.slice(index + 1),
            ],
          })
        }
        value={currentPromotionGroup.customRates[index]?.value}
        button
        isLine
      />
    </div>
  );
};

export default CustomPromotionRate;
