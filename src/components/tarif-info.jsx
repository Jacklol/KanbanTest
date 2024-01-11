import React, { useState } from 'react';

import { px } from '../constants/Px';
import { Checkboxes } from './checkboxes';

export const TarifInfo = ({ onClick, header }) => {
  const [checkboxes, setCheckboxes] = useState({
    whatsupLinkVisible: false,
    telegramLinkVisible: false,
    viberLinkVisible: false,
  });

  const handleInputChange = (key, value) => {
    setCheckboxes(prevInputs => ({
      ...prevInputs,
      [key]: value,
    }));
  };
  const arrayTitles = [
    {
      id: 100,
      title: 'Поймал - отпусти',
    },
    {
      id: 102,
      title: 'Без нормы вылова',
    },
    {
      id: 103,
      title: 'С нормой вылова',
    },
    {
      id: 104,
      title: 'Помощник (1 чел.)',
    },
    {
      id: 105,
      title: 'Поймал - отпусти',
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
        {header || 'Тариф для 1-го гостя'}
      </p>
      <div>
        <div></div>
      </div>

      <div>
        <div
          className="flex-column flex  justify-center"
          style={{
            gap: px(53),
          }}
        ></div>
        <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
          Поймал - отпусти
        </p>
        <div>Чекбокс</div>
        <div
          style={{
            fontSize: px(20),
            lineHeight: px(26),
          }}
        >
          0
        </div>
      </div>
      <div className="flex items-center justify-between">
        <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
          Без нормы вылова
        </p>
        <div>Чекбокс</div>
        <div
          style={{
            fontSize: px(20),
            lineHeight: px(26),
          }}
        >
          0
        </div>
      </div>
      <div className="flex items-center justify-between">
        <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
          С нормой вылова
        </p>
        <div>Чекбокс</div>
        <div
          style={{
            fontSize: px(20),
            lineHeight: px(26),
          }}
        >
          0
        </div>
      </div>
      <div className="flex items-center justify-between">
        <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
          Помощник (1 чел.)
        </p>
        <div>Чекбокс</div>
        <div
          style={{
            fontSize: px(20),
            lineHeight: px(26),
          }}
        >
          0
        </div>
      </div>
      <div
        onClick={() => {}}
        onKeyDown={() => {}}
        className="flex flex-row items-center justify-between"
      >
        <p
          style={{
            fontSize: px(15),
            lineHeight: px(20),
          }}
        >
          Стоимость аренды
        </p>
        <p
          style={{
            fontSize: px(20),
            lineHeight: px(26),
          }}
        >
          2500
        </p>
      </div>
      <div
        onClick={() => {}}
        onKeyDown={() => {}}
        className="flex flex-row items-center justify-between"
      >
        <p
          style={{
            fontSize: px(15),
            lineHeight: px(20),
          }}
        >
          Стоимость залога
        </p>
        <p
          style={{
            fontSize: px(20),
            lineHeight: px(26),
          }}
        >
          20%
        </p>
      </div>
      <div
        onClick={() => {}}
        onKeyDown={() => {}}
        className="flex flex-row items-center justify-between"
      >
        <p
          style={{
            fontSize: px(15),
            lineHeight: px(20),
          }}
        >
          Наценка на выходные
        </p>
        <p
          style={{
            fontSize: px(20),
            lineHeight: px(26),
          }}
        >
          20%
        </p>
      </div>
      <div
        onClick={() => {}}
        onKeyDown={() => {}}
        className="flex flex-row items-center justify-between"
      >
        <p
          style={{
            fontSize: px(15),
            lineHeight: px(20),
          }}
        >
          Штраф за поздний выезд (1 час)
        </p>
        <p
          style={{
            fontSize: px(20),
            lineHeight: px(26),
          }}
        >
          700
        </p>
      </div>
    </div>
  );
};

export default TarifInfo;
