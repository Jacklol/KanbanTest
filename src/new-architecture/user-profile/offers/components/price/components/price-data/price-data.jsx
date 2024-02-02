/* eslint-disable unicorn/no-useless-spread */
/* eslint-disable sonarjs/no-duplicate-string */
import React, { useEffect, useState } from 'react';

import { interestData } from '../../../../../../../constants/Component/date-picker';
import { Picker, PickerInput } from '../../../../../../shared';
import { px } from '../../../../../../utils';
import { useUserProfile } from '../../../../../hooks';

export const PriceData = ({ locationType }) => {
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

  const {
    data: { currentPriceGroup },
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

  const { weekendExtraCharge, isHelp, isCaught, isWithNorm, isWithoutNorm } =
    currentPriceGroup || {};

  useEffect(() => {
    if (!weekendExtraCharge) setCurrentPriceGroup({ weekendExtraCharge: '0%' });
    if (isHelp === null) setCurrentPriceGroup({ isHelp: false });
    if (isCaught === null) setCurrentPriceGroup({ isCaught: false });
    if (isWithNorm === null) setCurrentPriceGroup({ isWithNorm: false });
    if (isWithoutNorm === null) setCurrentPriceGroup({ isWithoutNorm: false });
  }, []);

  console.log('currentPriceGroup', currentPriceGroup);

  const tariffForFirstGuest = [
    {
      id: 1,
      title: 'Поймал - отпусти',
      isCheckbox: true,
      checkedValue: 'isCaught',
      checkValue: 'caughtValue',
      value: 'caughtValue',
      show: showCaughtReleaseChecked,
      setShow: setShowCaughtReleaseChecked,
    },
    {
      id: 2,
      title: 'Без нормы вылова',
      isCheckbox: true,
      checkedValue: 'isWithoutNorm',
      checkValue: 'withoutNormValue',
      value: 'withoutNormValue',
      show: showWithoutNorm,
      setShow: setShowWithoutNorm,
    },
    {
      id: 3,
      title: 'С нормой вылова',
      isCheckbox: true,
      checkedValue: 'isWithNorm',
      checkValue: 'withNormValue',
      value: 'withNormValue',
      show: showWithNorm,
      setShow: setShowWithNorm,
    },
    {
      id: 4,
      title: 'Помощник (1 чел.)',
      isCheckbox: true,
      checkedValue: 'isHelp',
      checkValue: 'helpValue',
      value: 'helpValue',
      show: showHelp,
      setShow: setShowHelp,
    },
    {
      id: 5,
      title: 'Наценка на выходные',
      isCheckbox: false,
      value: 'weekendExtraCharge',
      show: showWeekendExtraCharge,
      setShow: setShowWeekendExtraCharge,
    },
    {
      id: 6,
      title: 'Штраф за поздний выезд (1 час)',
      isCheckbox: false,
      value: 'checkoutPenalty',
      show: showCheckoutPenalty,
      setShow: setShowCheckoutPenalty,
    },
  ];

  const objectOnTheCoast = [
    {
      id: 1,
      title: 'Стоимость аренды',
      checkValue: 'rentCost',
      value: 'cost',
      type: 'FISHING',
      show: showCost,
      setShow: setShowcost,
    },
    {
      id: 2,
      title: 'Наценка на выходные',
      checkValue: 'objectWekendExtraCharge',
      value: 'objectWeekendExtraCharge',
      type: 'FISHING',
      show: showObjectWeekendExtraCharge,
      setShow: setShowObjectWeekendExtraCharge,
    },
    {
      id: 3,
      title: 'Штраф за поздний выезд (1 час)',
      checkValue: 'objectCheckoutPenalty',
      value: 'objectCheckoutPenalty',
      type: 'FISHING',
      show: showObjectCheckoutPenalty,
      setShow: setShowObjectCheckoutPenalty,
    },
    {
      id: 1,
      title: 'Стоимость аренды',
      checkValue: 'rentCost',
      value: 'cost',
      type: 'REST',
      show: showCost,
      setShow: setShowcost,
    },
    {
      id: 2,
      title: 'Наценка на выходные',
      checkValue: 'objectWekendExtraCharge',
      value: 'objectWeekendExtraCharge',
      type: 'REST',
      show: showObjectWeekendExtraCharge,
      setShow: setShowObjectWeekendExtraCharge,
    },
    {
      id: 3,
      title: 'Штраф за поздний выезд (1 час)',
      checkValue: 'objectCheckoutPenalty',
      value: 'objectCheckoutPenalty',
      type: 'REST',
      show: showObjectCheckoutPenalty,
      setShow: setShowObjectCheckoutPenalty,
    },
    {
      id: 1,
      title: 'Стоимость',
      checkValue: 'rentCost',
      value: 'cost',
      type: 'SERVICE',
      show: showCost,
      setShow: setShowcost,
    },
    {
      id: 2,
      title: 'Наценка на выходные',
      checkValue: 'objectWekendExtraCharge',
      value: 'objectWeekendExtraCharge',
      type: 'SERVICE',
      show: showObjectWeekendExtraCharge,
      setShow: setShowObjectWeekendExtraCharge,
    },
    {
      id: 3,
      title: 'Стоимость залога',
      checkValue: 'deposit',
      value: 'deposit',
      type: 'SERVICE',
      show: showDeposit,
      setShow: setShowDeposit,
    },
    {
      id: 4,
      title: 'Штраф за порчу',
      checkValue: 'demagePenalty',
      value: 'demagePenalty',
      type: 'SERVICE',
      show: showDemage,
      setShow: setShowDemage,
    },
    {
      id: 5,
      title: 'Штраф за поздний выезд (1 час)',
      checkValue: 'objectCheckoutPenalty',
      value: 'objectCheckoutPenalty',
      type: 'SERVICE',
      show: showObjectCheckoutPenalty,
      setShow: setShowObjectCheckoutPenalty,
    },
  ];

  return (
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
              gap: px(14),
            }}
            className="flex  flex-col justify-center"
          >
            {tariffForFirstGuest?.map(item => (
              <div key={item.id} className="flex">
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
                          item.id === 1 && setCurrentPriceGroup({ isCaught: !isCaught });
                          item.id === 2 && setCurrentPriceGroup({ isWithoutNorm: !isWithoutNorm });
                          item.id === 3 && setCurrentPriceGroup({ isWithNorm: !isWithNorm });
                          item.id === 4 && setCurrentPriceGroup({ isHelp: !isHelp });
                        }}
                        className={` cursor-pointer ${
                          currentPriceGroup?.[item.checkedValue]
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
                      style={{ fontSize: px(20), lineHeight: px(26) }}
                      className="font-normal"
                    >
                      {currentPriceGroup[item.value] || '0'}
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
                    onChange={vl =>
                      setCurrentPriceGroup({ ...currentPriceGroup, ...{ [item.value]: vl } })
                    }
                    value={currentPriceGroup[item.value]}
                    button
                    isLine
                  />
                )}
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
              >
                2 часа
              </div>
            </div>
          </div>
        </>
      )}

      <p
        style={{
          fontSize: px(20),
          lineHeight: px(26),
          paddingTop: px(40),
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
                    style={{ fontSize: px(20), lineHeight: px(26) }}
                    className="font-normal"
                  >
                    {currentPriceGroup[item.value] || '0'}
                  </div>
                </div>
              </div>
              <PickerInput
                singleItem
                title="Стоимость. Цена"
                show={item.show}
                onClose={() => item.setShow(false)}
                onChange={vl =>
                  setCurrentPriceGroup({ ...currentPriceGroup, ...{ [item.value]: vl } })
                }
                value={currentPriceGroup[item.value]}
                button
                isLine
              />
            </div>
          ))}
      </div>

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
          /* onClick={() => {
                  openPicker(12);
                }}
                onKeyDown={() => {
                  openPicker(12);
                }} */
        >
          {/* {pickerDate?.ashoreСheckoutTimeLimit} */} 2 часа
        </div>
      </div>
      {/* <DatePicker
        isLine
        modalId={1}
        singleItem
        title={"drumData?.[pickerId]?.title"}
        show={dram}
        setShow={setDram}
        data={['1', '2']}
        setPickerValue={setVal}
        pickerValue={val}
        buttonTitle="Применить"
      /> */}
    </div>
  );
};

export default PriceData;
