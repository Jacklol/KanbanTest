import React, { useEffect, useLayoutEffect, useState } from 'react';

import { Checkbox, TarifCard, TarifInfo } from '../../../../../../../components';
import Period from '../../../../../../../components/period';
import { Picker } from '../../../../../../shared';
import { px } from '../../../../../../utils';
import { useUserProfile } from '../../../../../hooks';
import { useDispatch } from 'react-redux';
import { periodData } from '../../../../constants/picker-data';
import { updatePrice } from '../../../../../../../actions/section-price';
import { getHeader } from '../../../../../../../constants/Function';

export const PriceRate = ({ priceInfo, checked: defaultChecked = false, onChange }) => {
  const [checked, setChecked] = useState();
  const [showStartPeriodPicker, setShowStartPeriodPicker] = useState(false);
  const [showEndPeriodPicker, setShowEndPeriodPicker] = useState(false);
  const dispatch = useDispatch();

  const {
    data: { priceGroup, selectedSector, currentPriceGroup },
    setData: setUserProfile,
    updateFunction: updateUserProfile,
  } = useUserProfile();

  const setCurrentPriceGroup = fields =>
    setUserProfile({
      currentPriceGroup: {
        ...currentPriceGroup,
        ...fields,
      },
    });

  const {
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
  } = currentPriceGroup || {};

  useEffect(() => {
    if (currentPriceGroup)
      dispatch(
        updatePrice({
          data: {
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
  }, [currentPriceGroup]);

  useLayoutEffect(() => {
    setChecked(defaultChecked);
  }, [defaultChecked]);

  const handleChange = c => {
    setChecked(c);
    if (onChange) onChange(c);
  };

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
          style={{
            paddingLeft: px(100),
            paddingRight: px(69),
          }}
        >
          <TarifCard
            price={priceInfo.cost || '0'}
            isSunActive
            time={priceInfo.periodStart || '00:00'}
            endTime={priceInfo.periodEnd || '00:00'}
            typeTime={priceInfo.type}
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

      {checked && (
        <>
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
          </div>



          {/* <div
            style={{
              paddingTop: px(40),
              paddingBottom: px(40),
            }}
          >
            <div>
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
                  gap: px(14),
                }}
                className="flex  flex-col justify-center"
              >
                {arrayTitles?.map(item => (
                  <div key={item.id} className="flex">
                    <div className="flex w-full  items-center justify-between ">
                      <div
                        style={{
                          width: px(item?.key && 169),
                          fontSize: px(15),
                          lineHeight: px(20),
                        }}
                        className="font-normal"
                      >
                        {item.title}
                      </div>
                      <div
                        style={{
                          width: px(item?.key && 121),
                        }}
                        className={`flex items-center ${item?.key && 'justify-between'} `}
                      >
                        {item?.key && (
                          <div
                            value={checkboxes?.[item?.key]}
                            onClick={() => handleInputChange(item?.key, !checkboxes?.[item?.key])}
                            onKeyDown={() => handleInputChange(item?.key, !checkboxes?.[item?.key])}
                            className={` cursor-pointer ${
                              checkboxes?.[item?.key]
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
                          // onClick={checkboxes?.[item?.key] ? openPicker(item?.id) : () => {}}
                          // onKeyDown={checkboxes?.[item?.key] ? openPicker(item?.id) : () => {}}
                          onClick={() => {
                            openPicker(item?.id);
                          }}
                          onKeyDown={() => {
                            openPicker(item?.id);
                          }}
                          style={{ fontSize: px(20), lineHeight: px(26) }}
                          className="font-normal"
                        >
                          {item.stringNumber}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                <div
                  style={{
                    paddingTop: px(3),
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
                      paddingBottom: px(3),
                    }}
                    className="inline-block border-b-[1px] border-solid border-black border-opacity-30 font-normal"
                    onClick={() => {
                      openPicker(8);
                    }}
                    onKeyDown={() => {
                      openPicker(8);
                    }}
                  >
                    {pickerDate?.checkoutTimeLimit}
                  </div>
                </div>
              </div>
              {type === 'fishing' &&
                (priceDiscountAction === 'price' || priceDiscountAction === 'discount') && (
                  <>
                    <p
                      style={{
                        fontSize: px(20),
                        lineHeight: px(26),
                        paddingTop: px(40),
                        paddingBottom: px(17),
                      }}
                      className="font-normal"
                    >
                      {priceDiscountAction === 'price'
                        ? 'Объект на берегу. Наценка'
                        : 'Скидка на Объект на берегу'}
                    </p>
                    <div
                      style={{
                        gap: px(14),
                      }}
                      className="flex  flex-col justify-center"
                    >
                      {arrayOnShore?.map(item => (
                        <div key={item.key} className="flex">
                          <div className="flex w-full  items-center justify-between ">
                            <div
                              style={{
                                width: px(item?.key && 169),
                                fontSize: px(15),
                                lineHeight: px(20),
                              }}
                              className="font-normal"
                            >
                              {item.title}
                            </div>
                            <div
                              style={{
                                width: px(item?.key && 121),
                              }}
                              className={`flex items-center ${item?.key && 'justify-between'} `}
                            >
                              {item?.key && (
                                <div
                                  value={checkboxes?.[item?.key]}
                                  onClick={() =>
                                    handleInputChange(item?.key, !checkboxes?.[item?.key])
                                  }
                                  onKeyDown={() =>
                                    handleInputChange(item?.key, !checkboxes?.[item?.key])
                                  }
                                  className={` cursor-pointer ${
                                    checkboxes?.[item?.key]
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
                                  openPicker(item?.id);
                                }}
                                onKeyDown={() => {
                                  openPicker(item?.id);
                                }}
                                style={{ fontSize: px(20), lineHeight: px(26) }}
                                className="font-normal"
                              >
                                {item.stringNumber}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    {priceDiscountAction === 'price' && (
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
                            onClick={() => {
                              openPicker(12);
                            }}
                            onKeyDown={() => {
                              openPicker(12);
                            }}
                          >
                            {pickerDate?.ashoreСheckoutTimeLimit}
                          </div>
                        </div>
                      </>
                    )}
                  </>
                )}
            </div>
          </div> */}
        </>
      )}
    </div>
  );
};

export default PriceRate;
