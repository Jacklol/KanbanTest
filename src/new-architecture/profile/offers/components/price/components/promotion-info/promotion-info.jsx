/* eslint-disable no-unsafe-optional-chaining */
/* eslint-disable no-restricted-syntax */
/* eslint-disable unicorn/no-lonely-if */
/* eslint-disable no-unused-expressions */
/* eslint-disable no-shadow */
/* eslint-disable unicorn/no-useless-spread */
/* eslint-disable sonarjs/no-duplicate-string */
import React, { useMemo, useState } from 'react';
import { useDispatch } from 'react-redux';

import { updatePromotion } from '../../../../../../../actions/section-promotion';
import { interestData } from '../../../../../../../constants/Component/date-picker';
import { Picker } from '../../../../../../shared';
import { px } from '../../../../../../utils';
import { useProfile } from '../../../../../hooks';
import { CustomPromotionRate } from '../custom-promotion-rate';
import { calculatePriceWithPromotion } from '../price-rate/price-rate';
import { PromotionPeriod } from '../promotion-period';

export const PromotionInfo = ({ locationType, setPromotion, priceInfo }) => {
  const [showHelp, setShowHelp] = useState(false);
  const [showWithNorm, setShowWithNorm] = useState(false);
  const [showCost, setShowcost] = useState(false);
  const [showCaughtValue, setShowCaughtValue] = useState(false);
  const [showWithoutNorm, setShowWithoutNorm] = useState(false);
  const dispatch = useDispatch();

  const {
    data: { locations, selectedLocationId, currentPromotionGroup },
    setData: setProfile,
  } = useProfile();

  const dispatchCurrentPromotionGroup = newPromotionGroup => {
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
    } = newPromotionGroup;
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
  };

  const LocationCustomRates = useMemo(
    () =>
      locations?.find(location => location.id === selectedLocationId)?.customRates ||
      locations[0]?.customRates,
    [locations, selectedLocationId],
  );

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
  } = currentPromotionGroup || {};

  const currentCustomRates = useMemo(
    () => LocationCustomRates.filter(cr => cr.type === type),
    [LocationCustomRates, type],
  );

  const setCurrentPromotionGroup = fields => {
    let newCurrentPromotionGroup = {
      ...currentPromotionGroup,
      ...fields,
    };

    let updatedCustomRates = newCurrentPromotionGroup.customRates || [];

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

    newCurrentPromotionGroup = {
      ...newCurrentPromotionGroup,
      customRates: updatedCustomRates,
    };

    dispatchCurrentPromotionGroup(newCurrentPromotionGroup);

    setPromotion(
      calculatePriceWithPromotion(
        newCurrentPromotionGroup,
        newCurrentPromotionGroup.cost,
        priceInfo,
      ),
    );

    setProfile({
      locations: locations.map(location => {
        if (location.id === selectedLocationId) {
          return {
            ...location,
            promotions: location.promotions.map(promotion => {
              if (promotion.id === newCurrentPromotionGroup.groupId) {
                return {
                  ...promotion,
                  rates: promotion.rates.map(rate => {
                    if (rate.id === currentPromotionGroup.id) {
                      return newCurrentPromotionGroup;
                    }
                    return rate;
                  }),
                };
              }
              return promotion;
            }),
          };
        }
        return location;
      }),
      currentPromotionGroup: newCurrentPromotionGroup,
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

  console.log('caughtValue', caughtValue);
  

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
          dispatchFunction={dispatchCurrentPromotionGroup}
          priceInfo={priceInfo}
          start={periodStart}
          end={periodEnd}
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
              Акция на Тарифы
            </p>
            <div
              style={{
                gap: px(14),
              }}
              className="flex  flex-col justify-center"
            >
              {tariffForFirstGuest?.map(item => (
                <div key={item.id} className="flex">
                  <div
                    className="flex w-full  items-center justify-between "
                    style={{ marginBottom: item.id === 2 ? px(40) : 0 }}
                  >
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
                      style={{
                        width: px(item?.isCheckbox && 121),
                      }}
                      className={`flex items-center ${item?.isCheckbox && 'justify-between'} `}
                    >
                      {item?.isCheckbox && (
                        <div
                          aria-hidden
                          onClick={() => {
                            item.id === 1 &&
                              caughtValue !== '0%' &&
                              caughtValue &&
                              setCurrentPromotionGroup({ isCaught: !isCaught });
                            item.id === 2 &&
                              helpValue !== '0%' &&
                              helpValue &&
                              setCurrentPromotionGroup({ isHelp: !isHelp });

                            item.id === 3 &&
                              withoutNormValue !== '0%' &&
                              withoutNormValue &&
                              setCurrentPromotionGroup({ isWithoutNorm: !isWithoutNorm });

                            item.id === 4 &&
                              withNormValue !== '0%' &&
                              withNormValue &&
                              setCurrentPromotionGroup({ isWithNorm: !isWithNorm });
                          }}
                          className={` cursor-pointer ${
                            currentPromotionGroup?.[item.checkedValue]
                              ? 'bg-[#0a84fe]'
                              : 'border-[1px] border-solid border-[#000] bg-white'
                          }`}
                          style={{
                            width: px(17),
                            height: px(17),
                          }}
                        />
                      )}
                      <div
                        onClick={() => {
                          item.setShow(true);
                        }}
                        onKeyDown={() => {
                          item.setShow(true);
                        }}
                        style={{
                          fontSize: px(20),
                          lineHeight: px(26),
                          color:
                            currentPromotionGroup?.[item.checkedValue] ||
                            (currentPromotionGroup[item.value] &&
                              currentPromotionGroup[item.value] !== '0' &&
                              currentPromotionGroup[item.value] !== '0%')
                              ? '#0a84fe'
                              : 'black',
                        }}
                        className="font-normal"
                      >
                        {currentPromotionGroup[item.value] || '0%'}
                      </div>
                    </div>
                  </div>
                  {item.id === 1 && (
                    <Picker
                      singleItem
                      title="Скидка"
                      show={showCaughtValue}
                      onClose={() => setShowCaughtValue(false)}
                      data={{
                        caughtValue: interestData.interest,
                      }}
                      onChange={({ caughtValue }) => setCurrentPromotionGroup({ caughtValue })}
                      value={caughtValue || '0%'}
                      button
                      isLine
                    />
                  )}
                  {item.id === 2 && (
                    <Picker
                      singleItem
                      title="Скидка"
                      show={showWithoutNorm}
                      onClose={() => setShowWithoutNorm(false)}
                      data={{
                        withoutNormValue: interestData.interest,
                      }}
                      onChange={({ withoutNormValue }) =>
                        setCurrentPromotionGroup({ withoutNormValue })
                      }
                      value={withoutNormValue || '0%'}
                      button
                      isLine
                    />
                  )}
                  {item.id === 3 && (
                    <Picker
                      singleItem
                      title="Скидка"
                      show={showWithNorm}
                      onClose={() => setShowWithNorm(false)}
                      data={{
                        withNormValue: interestData.interest,
                      }}
                      onChange={({ withNormValue }) => setCurrentPromotionGroup({ withNormValue })}
                      value={withNormValue || '0%'}
                      button
                      isLine
                    />
                  )}
                  {item.id === 4 && (
                    <Picker
                      singleItem
                      title="Скидка"
                      show={showHelp}
                      onClose={() => setShowHelp(false)}
                      data={{
                        helpValue: interestData.interest,
                      }}
                      onChange={({ helpValue }) => {
                        setCurrentPromotionGroup({ helpValue });
                      }}
                      value={helpValue || '0%'}
                      button
                      isLine
                    />
                  )}
                </div>
              ))}
              {currentCustomRates?.map((item, index) => (
                <CustomPromotionRate
                  setCurrentPromotionGroup={setCurrentPromotionGroup}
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
                dispatchFunction={dispatchCurrentPromotionGroup}
                priceInfo={priceInfo}
                start={objectPeriodStart}
                end={objectperiodEnd}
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
            ? 'Акция на Объект на берегу'
            : locationType === 'REST'
              ? 'Акция на Объект'
              : 'Акция на Услуги'}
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
                  {currentPromotionGroup.cost || '0%'}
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
                setCurrentPromotionGroup({ cost });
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

export default PromotionInfo;
