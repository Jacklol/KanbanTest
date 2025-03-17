/* eslint-disable no-restricted-syntax */
/* eslint-disable no-shadow */
/* eslint-disable no-unused-expressions */
/* eslint-disable unicorn/no-useless-spread */
/* eslint-disable sonarjs/no-duplicate-string */
import React, { useEffect, useMemo, useState } from 'react';
import { useDispatch } from 'react-redux';

import { updatePrice } from '../../../../../../../actions/section-price';
import { interestData, period } from '../../../../../../../constants/Component/date-picker';
import { Picker, PickerInput } from '../../../../../../shared';
import { px } from '../../../../../../utils';
import { useProfile } from '../../../../../hooks';
import { periodData } from '../../../../constants/picker-data';
import { AddTariff } from '../add-tariff';
import { CustomRate } from '../custom-rate';
import { calculatePriceValue } from './calculate-price-value';
import { getObjectOnTheCoast } from './object-on-the-cost';
import { getTariffForFirstGuest } from './tarrif-for-first-guest';

export const PriceInfo = ({
  locationType,
  priceInfo,
  setPriceValue,
  setPriceStart,
  setPriceEnd,
}) => {
  const [showHelp, setShowHelp] = useState(false);
  const [showWithNorm, setShowWithNorm] = useState(false);
  const [showCost, setShowcost] = useState(false);
  const [showCaughtReleaseChecked, setShowCaughtReleaseChecked] = useState(false);
  const [showWithoutNorm, setShowWithoutNorm] = useState(false);
  const [showObjectCheckoutPenalty, setShowObjectCheckoutPenalty] = useState(false);
  const [showObjectWeekendExtraCharge, setShowObjectWeekendExtraCharge] = useState(false);
  const [showWeekendExtraCharge, setShowWeekendExtraCharge] = useState(false);
  const [showCheckoutPenalty, setShowCheckoutPenalty] = useState(false);
  const [showDemage, setShowDemage] = useState(false);
  const [showDeposit, setShowDeposit] = useState(false);
  const [showObjectCheckoutTimeLimit, setShowObjectCheckoutTimeLimit] = useState(false);
  const [showCheckoutTimeLimit, setShowCheckoutTimeLimit] = useState(false);
  const [showStartPeriodPicker, setShowStartPeriodPicker] = useState(false);
  const [showEndPeriodPicker, setShowEndPeriodPicker] = useState(false);
  const dispatch = useDispatch();
  const [showAddTariff, setShowAddTariff] = useState(false);

  const {
    data: { locations, selectedLocationId, currentPriceGroup },
    setData: setProfile,
    updateFunction: updateProfile,
  } = useProfile();

  const {
    caughtValue,
    helpValue,
    isCaught,
    isHelp,
    isWithNorm,
    isWithoutNorm,
    withNormValue,
    withoutNormValue,
    type,
    periodStart,
    periodEnd,
    weekendExtraCharge,
    checkoutTimeLimit,
    cost,
    objectCheckoutTimeLimit,
    customRates,
  } = currentPriceGroup || {};

  const dispatchCurrentPriceGroup = priceGroup => {
    const { periodStart, periodEnd, checkoutTimeLimit, cost, id } = priceGroup;
    const data = {
      ...priceGroup,
      periodStart: periodStart || '00:00',
      periodEnd: periodEnd || '00:00',
      checkoutTimeLimit: checkoutTimeLimit || '1 час',
      cost: cost === null ? '0' : cost,
    };

    console.log('dispatchCurrentPriceGroup', data);

    dispatch(
      updatePrice({
        data,
        id,
      }),
    );
  };

  const LocationCustomRates = useMemo(
    () =>
      locations?.find(location => location.id === selectedLocationId)?.customRates ||
      locations[0]?.customRates,
    [locations, selectedLocationId],
  );

  const setCurrentPriceGroup = fields => {
    const newPriceGroup = {
      ...currentPriceGroup,
      ...fields,
    };

    console.log('setCurrentPriceGroup');

    dispatchCurrentPriceGroup(newPriceGroup);
    setProfile({ currentPriceGroup: newPriceGroup });
  };

  const currentCustomRates = useMemo(
    () => LocationCustomRates.filter(cr => cr.type === type),
    [LocationCustomRates, type],
  );

  const updateRates = () => {
    for (const currentCustomRate of currentCustomRates) {
      if (
        customRates.filter(customRate => customRate.name === currentCustomRate.name).length === 0
      ) {
        setCurrentPriceGroup({
          customRates: [
            ...customRates,
            {
              customRateId: currentCustomRate.id,
              name: currentCustomRate.name,
              value: 0,
              checked: false,
            },
          ],
        });
        return;
      }
    }
    if (Array.isArray(customRates)) {
      for (const customRate of customRates) {
        if (
          currentCustomRates.filter(currentCustomRate => currentCustomRate.name === customRate.name)
            .length === 0
        ) {
          const index = customRates.indexOf(customRate);
          setCurrentPriceGroup({
            customRates: [...customRates.slice(0, index), ...customRates.slice(index + 1)],
          });
        }
      }
    }
  };

  const tariffForFirstGuest = getTariffForFirstGuest({
    showCaughtReleaseChecked,
    setShowCaughtReleaseChecked,
    showHelp,
    setShowHelp,
    showWithoutNorm,
    setShowWithoutNorm,
    showWithNorm,
    setShowWithNorm,
    showWeekendExtraCharge,
    setShowWeekendExtraCharge,
    showCheckoutPenalty,
    setShowCheckoutPenalty,
  });

  const objectOnTheCoast = getObjectOnTheCoast({
    showCost,
    setShowcost,
    showObjectWeekendExtraCharge,
    setShowObjectWeekendExtraCharge,
    showObjectCheckoutPenalty,
    setShowObjectCheckoutPenalty,
    showDeposit,
    setShowDeposit,
    showDemage,
    setShowDemage,
  });

  const handleTariffSelect = id => {
    switch (id) {
      case 1: {
        if (caughtValue !== '0' && caughtValue) setCurrentPriceGroup({ isCaught: !isCaught });
        break;
      }
      case 2: {
        if (helpValue !== '0' && helpValue && isCaught) setCurrentPriceGroup({ isHelp: !isHelp });
        break;
      }
      case 3: {
        if (withoutNormValue !== '0' && withoutNormValue)
          setCurrentPriceGroup({ isWithoutNorm: !isWithoutNorm });
        break;
      }
      case 4: {
        if (withNormValue !== '0' && withNormValue)
          setCurrentPriceGroup({ isWithNorm: !isWithNorm });
        break;
      }
      default: {
        break;
      }
    }
  };

  const newPriceValue = calculatePriceValue({
    locationType,
    cost,
    isCaught,
    caughtValue,
    isHelp,
    helpValue,
    isWithNorm,
    withNormValue,
    isWithoutNorm,
    withoutNormValue,
    customRates,
  });

  useEffect(() => {
    setPriceStart(periodStart);
    setPriceEnd(periodEnd);
    setPriceValue(newPriceValue);
  }, [periodStart, periodEnd, setPriceStart, setPriceEnd, setPriceValue, newPriceValue]);

  return (
    <>
      <div
        className="flex flex-col"
        style={{
          gap: px(10),
          marginBottom: px(40),
        }}
      >
        <div>
          <p style={{ fontSize: px(20), lineHeight: px(26) }} className="font-normal">
            Период
          </p>
          <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
            Указать время действия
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
            <Picker
              singleItem
              title="Период. Время"
              show={showStartPeriodPicker}
              onClose={() => setShowStartPeriodPicker(false)}
              data={{
                periodStart: periodData.period,
              }}
              onChange={({ periodStart }) => {
                setCurrentPriceGroup({ periodStart });
                updateProfile();
              }}
              value={{
                periodStart,
              }}
              button
              isLine
            />
            <Picker
              singleItem
              title="Период. Время"
              show={showEndPeriodPicker}
              onClose={() => setShowEndPeriodPicker(false)}
              data={{
                periodEnd: periodData.period,
              }}
              onChange={({ periodEnd }) => {
                setCurrentPriceGroup({ periodEnd });
                updateProfile();
              }}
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
              Тариф для 1-го гостя
            </p>
            <div
              style={{
                display: 'grid',
                gridAutoFlow: 'row',
                gridAutoRows: 'max-content',
                gap: px(14),
              }}
              className="flex  flex-col justify-center"
            >
              {tariffForFirstGuest
                ?.slice()
                .sort((a, b) => a.id - b.id)
                .filter(
                  item =>
                    item.title !== 'Наценка на выходные' &&
                    item.title !== 'Штраф за поздний выезд (1 час)',
                )
                .map(item => {
                  const isSelected = currentPriceGroup?.[item.checkedValue];
                  const value = currentPriceGroup[item.value];
                  return (
                    <div
                      key={item.id}
                      style={{ marginBottom: px(item.id === 2 ? 40 : 0) }}
                      className="flex"
                    >
                      <div className="flex w-full  items-center justify-between ">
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
                                handleTariffSelect(item.id);
                              }}
                              className={` cursor-pointer ${
                                isSelected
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
                                isSelected || (value && value !== '0' && value !== '0%')
                                  ? '#0a84fe'
                                  : 'black',
                            }}
                            className="font-normal"
                          >
                            {item.value === 'weekendExtraCharge' ? value || '0%' : value || '0'}
                          </div>
                        </div>
                      </div>
                      {item.title === 'Наценка на выходные' ? (
                        <Picker
                          singleItem
                          title="Наценка на выходные"
                          show={item.show}
                          onClose={() => item.setShow(false)}
                          data={{
                            weekendExtraCharge: interestData.interest,
                          }}
                          onChange={({ weekendExtraCharge }) =>
                            setCurrentPriceGroup({ weekendExtraCharge })
                          }
                          value={value || '0 %'}
                          button
                          isLine
                        />
                      ) : (
                        <PickerInput
                          singleItem
                          title="Стоимость. Цена"
                          show={item.show}
                          onClose={() => item.setShow(false)}
                          onClick={vl =>
                            setCurrentPriceGroup({
                              ...currentPriceGroup,
                              ...{ [item.value]: vl ?? 0 },
                            })
                          }
                          value={value}
                          button
                          isLine
                        />
                      )}
                    </div>
                  );
                })}
              {currentCustomRates?.map((item, index) => (
                <CustomRate key={item.id} customRate={item} index={index} />
              ))}
              <div
                aria-hidden
                style={{
                  color: '#0a84fe',
                  fontSize: px(15),
                  lineHeight: px(20),
                  marginBottom: px(40),
                }}
                className="font-normal"
                onClick={() => setShowAddTariff(true)}
              >
                Добавить тариф
              </div>
              {tariffForFirstGuest
                ?.slice()
                .sort((a, b) => a.id - b.id)
                .filter(
                  item =>
                    item.title === 'Наценка на выходные' ||
                    item.title === 'Штраф за поздний выезд (1 час)',
                )
                .map(item => {
                  const isSelected = currentPriceGroup?.[item.checkedValue];
                  const value = currentPriceGroup[item.value];
                  return (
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
                          style={{
                            width: px(item?.isCheckbox && 121),
                          }}
                          className={`flex items-center ${item?.isCheckbox && 'justify-between'} `}
                        >
                          {item?.isCheckbox && (
                            <div
                              aria-hidden
                              onClick={() => {
                                handleTariffSelect(item.id);
                              }}
                              className={` cursor-pointer ${
                                isSelected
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
                                isSelected || (value && value !== '0' && value !== '0%')
                                  ? '#0a84fe'
                                  : 'black',
                            }}
                            className="font-normal"
                          >
                            {item.value === 'weekendExtraCharge' ? value || '0%' : value || '0'}
                          </div>
                        </div>
                      </div>
                      {item.title === 'Наценка на выходные' ? (
                        <Picker
                          singleItem
                          title="Наценка на выходные"
                          show={item.show}
                          onClose={() => item.setShow(false)}
                          data={{
                            weekendExtraCharge: interestData.interest,
                          }}
                          onChange={({ weekendExtraCharge }) =>
                            setCurrentPriceGroup({ weekendExtraCharge })
                          }
                          value={value || '0 %'}
                          button
                          isLine
                        />
                      ) : (
                        <PickerInput
                          singleItem
                          title="Стоимость. Цена"
                          show={item.show}
                          onClose={() => item.setShow(false)}
                          onClick={vl =>
                            setCurrentPriceGroup({
                              ...currentPriceGroup,
                              ...{ [item.value]: vl ?? 0 },
                            })
                          }
                          value={value}
                          button
                          isLine
                        />
                      )}
                    </div>
                  );
                })}

              <div
                style={{
                  paddingTop: px(3),
                }}
              >
                <p
                  style={{
                    fontSize: px(15),
                    lineHeight: px(15),
                    marginBottom: px(5),
                  }}
                  className="opacity-59 font-normal"
                >
                  Предельное время позднего выезда
                </p>
                <p
                  style={{
                    fontSize: px(15),
                    lineHeight: px(15),
                  }}
                  className="font-normal opacity-50"
                >
                  Период
                </p>
              </div>
              <div>
                <div
                  style={{
                    fontSize: px(20),
                    lineHeight: px(26),
                    paddingTop: px(6),
                  }}
                  className="inline-block border-b-[1px] border-solid border-black border-opacity-30 font-normal"
                  onClick={() => setShowCheckoutTimeLimit(true)}
                  aria-hidden
                >
                  {checkoutTimeLimit || '1 час'}
                </div>
              </div>
              <Picker
                singleItem
                title="Период. Время"
                show={showCheckoutTimeLimit}
                onClose={() => setShowCheckoutTimeLimit(false)}
                data={{
                  checkoutTimeLimit: period.period,
                }}
                onChange={({ checkoutTimeLimit }) => setCurrentPriceGroup({ checkoutTimeLimit })}
                value={{
                  checkoutTimeLimit,
                }}
                button
                isLine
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
            ? 'Объект на берегу. Наценка'
            : locationType === 'REST'
              ? 'Тариф. Наценки'
              : 'Тариф. Наценки на Услуги'}
        </p>
        <div
          style={{
            gap: px(14),
          }}
          className="flex  flex-col justify-center"
        >
          {objectOnTheCoast
            ?.filter(item => item.type === locationType)
            .map(item => (
              <div key={item.id} className="flex">
                <div className="flex w-full  items-center justify-between ">
                  <div style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
                    {item.title}
                  </div>
                  <div className="flex items-center">
                    <div
                      aria-hidden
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
                          currentPriceGroup[item.value] &&
                          currentPriceGroup[item.value] !== '0' &&
                          currentPriceGroup[item.value] !== '0%'
                            ? '#0a84fe'
                            : 'black',
                      }}
                      className="font-normal"
                    >
                      {item.value === 'objectWeekendExtraCharge'
                        ? currentPriceGroup[item.value] || '0%'
                        : currentPriceGroup[item.value] || '0'}
                    </div>
                  </div>
                </div>
                {item.title === 'Наценка на выходные' ? (
                  <Picker
                    singleItem
                    title="Наценка на выходные"
                    show={item.show}
                    onClose={() => item.setShow(false)}
                    data={{
                      objectWeekendExtraCharge: interestData.interest,
                    }}
                    onChange={({ objectWeekendExtraCharge }) =>
                      setCurrentPriceGroup({ objectWeekendExtraCharge })
                    }
                    value={currentPriceGroup[item.value] || '0 %'}
                    button
                    isLine
                  />
                ) : (
                  <PickerInput
                    singleItem
                    title="Стоимость. Цена"
                    show={item.show}
                    onClose={() => item.setShow(false)}
                    onClick={vl => {
                      setCurrentPriceGroup({ ...currentPriceGroup, ...{ [item.value]: vl ?? 0 } });
                      updateProfile();
                    }}
                    value={currentPriceGroup[item.value]}
                    button
                    isLine
                  />
                )}
              </div>
            ))}
        </div>

        {locationType !== 'FISHING' && (
          <>
            <div
              style={{
                paddingTop: px(18),
                paddingBottom: px(13),
              }}
            >
              <p
                style={{
                  fontSize: px(15),
                  lineHeight: px(20),
                }}
                className="font-normal opacity-50"
              >
                Предельное время позднего выезда
              </p>
              <p
                style={{
                  fontSize: px(15),
                  lineHeight: px(20),
                }}
                className="font-normal opacity-50"
              >
                Период
              </p>
            </div>
            <div>
              <div
                style={{
                  fontSize: px(20),
                  lineHeight: px(26),
                  paddingBottom: px(5),
                }}
                className="inline-block border-b-[1px] border-solid border-black border-opacity-30 font-normal"
                onClick={() => setShowObjectCheckoutTimeLimit(true)}
                aria-hidden
              >
                {objectCheckoutTimeLimit || '1 час'}
              </div>
              <Picker
                singleItem
                title="Период. Время"
                show={showObjectCheckoutTimeLimit}
                onClose={() => setShowObjectCheckoutTimeLimit(false)}
                data={{
                  objectCheckoutTimeLimit: period.period,
                }}
                onChange={({ objectCheckoutTimeLimit }) =>
                  setCurrentPriceGroup({ objectCheckoutTimeLimit })
                }
                value={{
                  objectCheckoutTimeLimit,
                }}
                button
                isLine
              />
            </div>
          </>
        )}
        {showAddTariff && (
          <AddTariff
            show={showAddTariff}
            onChange={updateRates}
            onClose={() => setShowAddTariff(false)}
          />
        )}
      </div>
    </>
  );
};

export default PriceInfo;
