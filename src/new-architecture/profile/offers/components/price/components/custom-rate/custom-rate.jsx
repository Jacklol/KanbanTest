import React, { useEffect, useMemo, useState } from 'react';
import { useDispatch } from 'react-redux';

import { deleteCustomRates } from '../../../../../../../actions/location';
import { updatePrice } from '../../../../../../../actions/section-price';
import { CustomAlert } from '../../../../../../../components';
import { PickerInput } from '../../../../../../shared';
import { px } from '../../../../../../utils';
import { useProfile } from '../../../../../hooks';

export const CustomRate = ({ customRate, index }) => {
  const dispatch = useDispatch();
  const [show, setShow] = useState(false);
  const [showAlert, setShowAlert] = useState(false);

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

  useEffect(() => {
    if (customRates?.[index]?.value === 0 || customRates?.[index]?.value === '') {
      setCurrentPriceGroup({
        ...currentPriceGroup,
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

  /* console.log('customRate', customRate);
  console.log('index', index);
  console.log('customRates', customRates);
  console.log('currentPriceGroup', currentPriceGroup); */
  console.log('customRates', customRates);

  return (
    <>
      <div className="flex">
        <div className="flex w-full  items-center justify-between ">
          <div
            style={{
              width: px(169),
              fontSize: px(15),
              lineHeight: px(20),
            }}
            className="font-normal hover:text-[#0a84fe]"
          >
            <span aria-hidden onClick={() => setShowAlert(true)}>
              {customRate?.name}
            </span>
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
                    ...currentPriceGroup,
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
                color: customRates?.[index]?.value ? '#0a84fe' : 'black',
              }}
              className="font-normal"
            >
              {customRates?.[index]?.value || '0'}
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
          value={currentPriceGroup.customRates[index]?.value}
          button
          isLine
        />
      </div>
      {showAlert && (
        <CustomAlert
          onClickButtonSubmit={() => {
            LocationCustomRates.filter(item => item.name === customRate.name).map(async item => {
              await dispatch(deleteCustomRates({ id: item.id }));
              updateProfile();
            });
          }}
          onClickButtonClose={() => setShowAlert(false)}
          title={`Удалить тариф ${customRate.name}?`}
          buttonLeftText="Отмена"
          buttonRightText="Да"
          paddingLeftRight={px(50)}
        />
      )}
    </>
  );
};

export default CustomRate;
