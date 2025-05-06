/* eslint-disable no-unsafe-optional-chaining */
/* eslint-disable no-restricted-syntax */
/* eslint-disable unicorn/no-lonely-if */
/* eslint-disable no-unused-expressions */
/* eslint-disable no-shadow */
/* eslint-disable unicorn/no-useless-spread */
/* eslint-disable sonarjs/no-duplicate-string */
import React, { useMemo, useState } from 'react';
import { useDispatch } from 'react-redux';

import { updateDiscount } from '../../../../../../../actions/section-discount/thunks/update-group';
import { interestData } from '../../../../../../../constants/Component/date-picker';
import { Picker } from '../../../../../../shared';
import { px } from '../../../../../../utils';
import { useProfile } from '../../../../../hooks';
import { CustomDiscountRate } from '../custom-discount-rate';
import { calculatePriceWithDiscount } from '../price-rate/price-rate';
import { PromotionPeriod } from '../promotion-period';

export const DiscountInfo = ({ locationType, setDiscount, priceInfo, isOpen }) => {
  const [showHelp, setShowHelp] = useState(false);
  const [showWithNorm, setShowWithNorm] = useState(false);
  const [showCost, setShowcost] = useState(false);
  const [showCaughtValue, setShowCaughtValue] = useState(false);
  const [showWithoutNorm, setShowWithoutNorm] = useState(false);
  const dispatch = useDispatch();

  const {
    data: { locations, selectedLocationId, currentDiscountGroup },
    setData: setProfile,
  } = useProfile();

  const {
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
  } = currentDiscountGroup || {};

  const LocationCustomRates = useMemo(
    () =>
      locations?.find(location => location.id === selectedLocationId)?.customRates ||
      locations[0]?.customRates,
    [locations, selectedLocationId],
  );

  const dispatchCurrentDiscountGroup = newDiscountGroup => {
    const {
      id,
      type,
      cost,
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
      objectPeriodStart,
      objectperiodEnd,
      sectionGroupId,
      customRates,
    } = newDiscountGroup;
    dispatch(
      updateDiscount({
        data: {
          id,
          type,
          cost,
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
          objectPeriodStart,
          objectperiodEnd,
          sectionGroupId,
          customRates,
        },
        id: currentDiscountGroup.id,
      }),
    );
  };

  const currentCustomRates = useMemo(
    () => LocationCustomRates.filter(cr => cr.type === type),
    [LocationCustomRates, type],
  );

  const setCurrentDiscountGroup = fields => {
    let newCurrentDiscountGroup = {
      ...currentDiscountGroup,
      ...fields,
    };

    let updatedCustomRates = newCurrentDiscountGroup.customRates || [];

    for (const currentCustomRate of currentCustomRates) {
      if (!updatedCustomRates.some(customRate => customRate.name === currentCustomRate.name)) {
        updatedCustomRates = [
          ...updatedCustomRates,
          {
            customRateId: currentCustomRate.id,
            name: currentCustomRate.name,
            value: '0%',
            checked: false,
          },
        ];
      }
    }

    updatedCustomRates = updatedCustomRates.filter(customRate =>
      currentCustomRates.some(currentCustomRate => currentCustomRate.name === customRate.name),
    );

    newCurrentDiscountGroup = {
      ...newCurrentDiscountGroup,
      customRates: updatedCustomRates,
    };

    dispatchCurrentDiscountGroup(newCurrentDiscountGroup);

    setDiscount(
      calculatePriceWithDiscount(newCurrentDiscountGroup, newCurrentDiscountGroup?.cost, priceInfo),
    );

    setProfile({
      locations: locations.map(location => {
        if (location.id === selectedLocationId) {
          return {
            ...location,
            discounts: location.discounts.map(discount => {
              if (discount.id === newCurrentDiscountGroup.groupId) {
                return {
                  ...discount,
                  rates: discount.rates.map(rate => {
                    if (rate.id === newCurrentDiscountGroup.id) {
                      return newCurrentDiscountGroup;
                    }
                    return rate;
                  }),
                };
              }
              return discount;
            }),
          };
        }
        return location;
      }),
      currentDiscountGroup: {
        ...currentDiscountGroup,
        ...fields,
      },
    });
  };

  const tariffForFirstGuest = [
    {
      id: 1,
      title: 'Поймал - отпусти',
      isCheckbox: true,
      checkedValue: 'isCaught',
      checkValue: 'caughtValue',
      value: 'caughtValue',
      show: showCaughtValue,
      setShow: setShowCaughtValue,
    },
    {
      id: 2,
      title: 'Помощник (1 чел.)',
      isCheckbox: true,
      checkedValue: 'isHelp',
      checkValue: 'helpValue',
      value: 'helpValue',
      show: showHelp,
      setShow: setShowHelp,
    },
    {
      id: 3,
      title: 'Без нормы вылова',
      isCheckbox: true,
      checkedValue: 'isWithoutNorm',
      checkValue: 'withoutNormValue',
      value: 'withoutNormValue',
      show: showWithoutNorm,
      setShow: setShowWithoutNorm,
    },
    {
      id: 4,
      title: 'С нормой вылова',
      isCheckbox: true,
      checkedValue: 'isWithNorm',
      checkValue: 'withNormValue',
      value: 'withNormValue',
      show: showWithNorm,
      setShow: setShowWithNorm,
    },
  ];

  return (
    <>
      <div style={{ marginBottom: px(20) }}>
        <div style={{ marginBottom: px(10) }}>
          <p style={{ fontSize: px(20), lineHeight: px(26) }} className="font-normal">
            Период
          </p>
          <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
            Указать время действия
          </p>
        </div>
        <PromotionPeriod
          dispatchFunction={dispatchCurrentDiscountGroup}
          priceInfo={priceInfo}
          start={periodStart}
          end={periodEnd}
          discount
        />
      </div>
      <div>
        {locationType === 'FISHING' && (
          <>
            <p
              style={{
                fontSize: px(20),
                lineHeight: px(26),
                paddingBottom: px(18),
              }}
              className="font-normal"
            >
              Скидка на Тарифы
            </p>
            <div
              style={{
                gap: px(14),
              }}
              className="flex  flex-col justify-center"
            >
              {tariffForFirstGuest?.map(item => (
                <div key={item.id} className="flex">
                  <div className="flex w-full items-center justify-between">
                    <div
                      style={{
                        width: px(item?.isCheckbox && 169),
                        fontSize: px(15),
                        lineHeight: px(20),
                      }}
                      className="font-normal"
                    >
                      {item.title}
                    </div>
                    <div
                      style={{ width: px(item?.isCheckbox && 121) }}
                      className={`flex items-center ${item?.isCheckbox && 'justify-between'}`}
                    >
                      {item?.isCheckbox && (
                        <div
                          aria-hidden
                          onClick={() => {
                            if (item.id === 1 && caughtValue !== '0%' && caughtValue)
                              setCurrentDiscountGroup({ isCaught: !isCaught });
                            if (item.id === 2 && helpValue !== '0%' && helpValue)
                              setCurrentDiscountGroup({ isHelp: !isHelp });
                            if (item.id === 3 && withoutNormValue !== '0%' && withoutNormValue)
                              setCurrentDiscountGroup({ isWithoutNorm: !isWithoutNorm });
                            if (item.id === 4 && withNormValue !== '0%' && withNormValue)
                              setCurrentDiscountGroup({ isWithNorm: !isWithNorm });
                          }}
                          className={`cursor-pointer ${currentDiscountGroup?.[item.checkedValue] ? 'bg-[#0a84fe]' : 'border-[1px] border-solid border-[#000] bg-white'}`}
                          style={{ width: px(17), height: px(17) }}
                        />
                      )}
                      <div
                        onClick={() => item.setShow(true)}
                        onKeyDown={() => item.setShow(true)}
                        style={{
                          fontSize: px(20),
                          lineHeight: px(26),
                          color:
                            currentDiscountGroup?.[item.checkedValue] ||
                            (currentDiscountGroup[item.value] &&
                              currentDiscountGroup[item.value] !== '0' &&
                              currentDiscountGroup[item.value] !== '0%')
                              ? '#0a84fe'
                              : 'black',
                        }}
                        className="font-normal"
                      >
                        {currentDiscountGroup[item.value] || '0%'}
                      </div>
                    </div>
                  </div>
                  {item.id === 1 && (
                    <Picker
                      singleItem
                      title="Скидка"
                      show={showCaughtValue}
                      onClose={() => setShowCaughtValue(false)}
                      data={{ caughtValue: interestData.interest }}
                      onChange={({ caughtValue }) => setCurrentDiscountGroup({ caughtValue })}
                      value={caughtValue || '0%'}
                      button
                      isLine
                    />
                  )}
                  {item.id === 2 && (
                    <Picker
                      singleItem
                      title="Скидка"
                      show={showHelp}
                      onClose={() => setShowHelp(false)}
                      data={{ helpValue: interestData.interest }}
                      onChange={({ helpValue }) => {
                        setCurrentDiscountGroup({ helpValue });
                      }}
                      value={helpValue || '0%'}
                      button
                      isLine
                    />
                  )}
                  {item.id === 3 && (
                    <Picker
                      singleItem
                      title="Скидка"
                      show={showWithoutNorm}
                      onClose={() => setShowWithoutNorm(false)}
                      data={{ withoutNormValue: interestData.interest }}
                      onChange={({ withoutNormValue }) =>
                        setCurrentDiscountGroup({ withoutNormValue })
                      }
                      value={withoutNormValue || '0%'}
                      button
                      isLine
                    />
                  )}
                  {item.id === 4 && (
                    <Picker
                      singleItem
                      title="Скидка"
                      show={showWithNorm}
                      onClose={() => setShowWithNorm(false)}
                      data={{ withNormValue: interestData.interest }}
                      onChange={({ withNormValue }) => setCurrentDiscountGroup({ withNormValue })}
                      value={withNormValue || '0%'}
                      button
                      isLine
                    />
                  )}
                </div>
              ))}
              {currentCustomRates?.map((item, index) => (
                <CustomDiscountRate
                  setCurrentDiscountGroup={setCurrentDiscountGroup}
                  setDiscount={setDiscount}
                  key={item.id}
                  customRate={item}
                  index={index}
                />
              ))}
              <div style={{ paddingTop: px(26) }}>
                <p style={{ fontSize: px(20), lineHeight: px(26) }} className="font-normal">
                  Период
                </p>
                <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
                  Указать время
                </p>
              </div>
              <PromotionPeriod
                dispatchFunction={dispatchCurrentDiscountGroup}
                priceInfo={priceInfo}
                start={objectPeriodStart}
                end={objectperiodEnd}
                discount
                object
              />
            </div>
          </>
        )}

        <p
          style={{
            fontSize: px(20),
            lineHeight: px(26),
            marginTop: px(40),
            paddingBottom: px(17),
          }}
          className="font-normal"
        >
          {locationType === 'FISHING'
            ? 'Скидка на Объект на берегу'
            : locationType === 'REST'
              ? 'Скидка на Объект'
              : 'Скидка на Услуги'}
        </p>
        <div
          style={{
            gap: px(14),
          }}
          className="flex  flex-col justify-center"
        >
          <div className="flex">
            <div className="flex w-full  items-center justify-between ">
              <div style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
                Стоимость аренды
              </div>
              <div className="flex items-center">
                <div
                  aria-hidden
                  onClick={() => {
                    setShowcost(true);
                    /* setShowCaughtValue(false);
                    setShowWithoutNorm(false);
                    setShowWithNorm(false);
                    setShowHelp(false); */
                  }}
                  onKeyDown={() => {
                    setShowcost(true);
                  }}
                  style={{
                    fontSize: px(20),
                    lineHeight: px(26),
                    color: cost && cost !== '0' && cost !== '0%' ? '#0a84fe' : 'black',
                  }}
                  className="font-normal"
                >
                  {cost || '0%'}
                </div>
              </div>
            </div>
            <Picker
              singleItem
              title="Скидка"
              show={showCost}
              onClose={() => setShowcost(false)}
              data={{
                cost: interestData.interest,
              }}
              onChange={({ cost }) => {
                setCurrentDiscountGroup({ cost });
              }}
              value={cost || '0%'}
              button
              isLine
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default DiscountInfo;
