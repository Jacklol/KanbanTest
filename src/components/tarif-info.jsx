import React, { useState } from 'react';

import { sumThreeStrings } from '../constants/Function';
import { px } from '../constants/Px';

export const TarifInfo = ({ openPicker, header, pickerDate, drumData }) => {
  const [checkboxes, setCheckboxes] = useState({
    free: false,
    noLimit: false,
    limit: false,
    assistant: false,
  });

  const handleInputChange = (key, value) => {
    setCheckboxes(prevInputs => ({
      ...prevInputs,
      [key]: value,
    }));
  };
  const arrayTitles = [
    {
      id: drumData?.[2]?.pickerId,
      title: drumData?.[2]?.title,
      stringNumber: sumThreeStrings(
        pickerDate?.freeFirstNumber,
        pickerDate?.freeSecondNumber,
        pickerDate?.freeThirdNumber,
      ),

      key: drumData?.[2]?.key,
    },
    {
      id: drumData?.[3]?.pickerId,
      title: drumData?.[3]?.title,
      stringNumber: sumThreeStrings(
        pickerDate?.noLimitFirstNumber,
        pickerDate?.noLimitSecondNumber,
        pickerDate?.noLimitThirdNumber,
      ),
      key: drumData?.[3]?.key,
    },
    {
      id: drumData?.[4]?.pickerId,
      title: drumData?.[4]?.title,
      stringNumber: sumThreeStrings(
        pickerDate?.limitFirstNumber,
        pickerDate?.limitSecondNumber,
        pickerDate?.limitThirdNumber,
      ),
      key: drumData?.[4]?.key,
    },
    {
      id: drumData?.[5]?.pickerId,
      title: drumData?.[5]?.title,
      stringNumber: sumThreeStrings(
        pickerDate?.assistantFirstNumber,
        pickerDate?.assistantSecondNumber,
        pickerDate?.assistantThirdNumber,
      ),
      key: drumData?.[5]?.key,
    },
    {
      id: drumData?.[6]?.pickerId,
      title: drumData?.[6]?.title,
      stringNumber: `${pickerDate?.weekendExtraCharge}`,
      key: drumData?.[6]?.key,
    },
    {
      id: drumData?.[7]?.pickerId,
      title: drumData?.[7]?.title,
      stringNumber: sumThreeStrings(
        pickerDate?.checkoutPenaltyFirstNumber,
        pickerDate?.checkoutPenaltySecondNumber,
        pickerDate?.checkoutPenaltyThirdNumber,
      ),
      key: drumData?.[7]?.key,
    },
  ];

  return (
    <div>
      <p
        style={{
          fontSize: px(20),
          lineHeight: px(26),
          paddingBottom: px(18),
        }}
        className="font-normal"
      >
        {header}
      </p>
      <div
        style={{
          gap: px(14),
        }}
        className="flex  flex-col justify-center"
      >
        {arrayTitles?.map(item => (
          <div key={item.key} className="flex">
            <div className="flex w-full  items-center justify-between ">
              <div
                style={{ width: px(item?.key && 169), fontSize: px(15), lineHeight: px(20) }}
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
        <p>Объект на берегу. Наценка</p>
      </div>
    </div>
  );
};

export default TarifInfo;
