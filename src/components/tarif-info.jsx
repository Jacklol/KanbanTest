import React, { useState } from 'react';

import { px } from '../constants/Px';

export const TarifInfo = ({ openPicker, header, pickerDate }) => {
  const [checkboxes, setCheckboxes] = useState({
    free: false,
    noLiminit: false,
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
      id: 2,
      title: 'Поймал - отпусти',
      stringNumber: '0',
      key: 'free',
    },
    {
      id: 2,
      title: 'Без нормы вылова',
      stringNumber: '2500',
      key: 'noLiminit',
    },
    {
      id: 2,
      title: 'С нормой вылова',
      stringNumber: '0',
      key: 'limit',
    },
    {
      id: 2,
      title: 'Помощник (1 чел.)',
      stringNumber: '0',
      key: 'assistant',
    },
    {
      id: 2,
      title: 'Наценка на выходные',
      stringNumber: '20',
      key: '',
    },
    {
      id: 2,
      title: 'Штраф за поздний выезд (1 час)',
      stringNumber: '20',
      key: '',
    },
  ];

  return (
    <div>
      <p
        style={{
          fontSize: px(20),
          lineHeight: px(26),
          paddingBottom: px(22),
        }}
        className="font-normal"
      >
        {header}
      </p>
      <div
        style={{
          gap: px(20),
        }}
        className="flex  flex-col justify-center"
      >
        {arrayTitles?.map(item => (
          <div key={item.key} className="flex">
            <div className="flex items-center">
              <p
                style={{ width: px(169), fontSize: px(15), lineHeight: px(20) }}
                className="font-normal"
              >
                {item.title}
              </p>
              <div
                style={{
                  width: px(121),
                }}
                className={`flex items-center ${item?.key ? 'justify-between' : 'justify-end'} `}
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
      </div>
    </div>
  );
};

export default TarifInfo;
