import React, { useState } from 'react';

import { interestData } from '../../../../../../../constants/Component/date-picker';
import { Picker } from '../../../../../../shared';
import { px } from '../../../../../../utils';
import { useProfile } from '../../../../../hooks';

export const CustomPromotionRate = ({ customRate, index, setCurrentPromotionGroup }) => {
  const [show, setShow] = useState(false);

  const {
    data: { currentPromotionGroup },
  } = useProfile();
  const { customRates = [] } = currentPromotionGroup || {};

  const handleToggle = () => {
    const currentRate = customRates[index];
    if (currentRate && currentRate.value !== '0%' && currentRate.value !== '') {
      setCurrentPromotionGroup({
        customRates: [
          ...customRates.slice(0, index),
          {
            customRateId: customRate.id,
            name: customRate.name,
            value: currentRate.value,
            checked: !currentRate.checked,
          },
          ...customRates.slice(index + 1),
        ],
      });
    }
  };

  const handleChangeValue = vl => {
    setCurrentPromotionGroup({
      customRates: [
        ...customRates.slice(0, index),
        {
          customRateId: customRate.id,
          name: customRate.name,
          value: vl,
          checked: vl === '0%' || vl === '' ? false : customRates[index]?.checked || false,
        },
        ...customRates.slice(index + 1),
      ],
    });
  };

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
            onClick={handleToggle}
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
        onChange={({ vl }) => handleChangeValue(vl)}
        value={{ vl: currentPromotionGroup.customRates[index]?.value || '0%' }}
        button
        isLine
      />
    </div>
  );
};

export default CustomPromotionRate;
