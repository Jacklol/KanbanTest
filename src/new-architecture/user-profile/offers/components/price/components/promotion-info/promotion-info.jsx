/* eslint-disable no-shadow */
/* eslint-disable unicorn/no-useless-spread */
/* eslint-disable sonarjs/no-duplicate-string */
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';

import { updatePromotion } from '../../../../../../../actions/section-promotion';
import { interestData } from '../../../../../../../constants/Component/date-picker';
import { Picker, PickerInput } from '../../../../../../shared';
import { px } from '../../../../../../utils';
import { useUserProfile } from '../../../../../hooks';
import { PromotionPeriod } from '../promotion-period';

export const PromotionInfo = ({ locationType }) => {
  const [showHelp, setShowHelp] = useState(false);
  const [showWithNorm, setShowWithNorm] = useState(false);
  const [showCost, setShowcost] = useState(false);
  const [showCaughtValue, setShowCaughtValue] = useState(false);
  const [showWithoutNorm, setShowWithoutNorm] = useState(false);
  const [showObjectCheckoutPenalty, setShowObjectCheckoutPenalty] = useState(false);
  const [showObjectWeekendExtraCharge, setShowObjectWeekendExtraCharge] = useState(false);
  const [showWeekendExtraCharge, setShowWeekendExtraCharge] = useState(false);
  const [showCheckoutPenalty, setShowCheckoutPenalty] = useState(false);
  const [showDemage, setShowDemage] = useState(false);
  const [showDeposit, setShowDeposit] = useState(false);
  const dispatch = useDispatch();

  const {
    data: { currentPromotionGroup },
    setData: setUserProfile,
    updateFunction: updateUserProfile,
  } = useUserProfile();

  const setCurrentPromotionGroup = fields =>
    setUserProfile({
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
  } = currentPromotionGroup || {};

  useEffect(() => {
    if (!cost) setCurrentPromotionGroup({ cost: '0%' });
  }, []);

  const tariffForFirstGuest = [
    {
      id: 1,
      title: 'Поймал - отпусти',
      isCheckbox: true,
      checkedValue: false,
      checkValue: 'caughtValue',
      value: 'caughtValue',
      show: showCaughtValue,
      setShow: setShowCaughtValue,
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
      checkValue: 'withNormVakue',
      value: 'withNormVakue',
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
  ];

  const objectOnTheCoast = [
    {
      id: 1,
      title: 'Стоимость аренды',
      checkValue: 'rentCost',
      value: 'cost',
      show: showCost,
      setShow: setShowcost,
    },
  ];

  useEffect(() => {
    if (currentPromotionGroup)
      dispatch(
        updatePromotion({
          data: {
            // caughtReleaseChecked,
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
          },
          id: currentPromotionGroup.id,
        }),
      );
  }, [currentPromotionGroup]);

  return (
    <>
      <PromotionPeriod start={periodStart} end={periodEnd} />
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
                          value={currentPromotionGroup[item.checkedValue]}
                          onClick={() => {
                            setCurrentPromotionGroup({
                              ...currentPromotionGroup,
                              ...{ [item.checkedValue]: !item.checkedValue },
                            });
                          }}
                          /* value={currentPriceGroup?.rate[0][item.checkValue]} */
                          /* onClick={() => handleInputChange(item)}
                    onKeyDown={() => handleInputChange(item?.key, !checkboxes?.[item?.key])} */
                          className={` cursor-pointer ${
                            currentPromotionGroup?.rate?.filter(i => i.title === item.title)[0]
                              ?.checked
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
                        {currentPromotionGroup[item.value] || '0'}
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
                        setCurrentPromotionGroup({ weekendExtraCharge })
                      }
                      value={currentPromotionGroup[item.value] || '0 %'}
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
                        setCurrentPromotionGroup({
                          ...currentPromotionGroup,
                          ...{ [item.value]: +vl },
                        })
                      }
                      value={currentPromotionGroup[item.value]}
                      button
                      isLine
                    />
                  )}
                </div>
              ))}
              <PromotionPeriod start={objectPeriodStart} end={objectperiodEnd} />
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
                  }}
                  onKeyDown={() => {
                    setShowcost(true);
                  }}
                  style={{ fontSize: px(20), lineHeight: px(26) }}
                  className="font-normal"
                >
                  {currentPromotionGroup.cost || '0'}
                </div>
              </div>
            </div>
            <Picker
              singleItem
              title="Стоимость. Цена"
              show={showCost}
              onClose={() => setShowcost(false)}
              data={{
                cost: interestData.interest,
              }}
              onChange={cost => setCurrentPromotionGroup({ ...currentPromotionGroup, ...{ cost } })}
              value={cost}
              button
              isLine
            />
          </div>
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
    </>
  );
};

export default PromotionInfo;
