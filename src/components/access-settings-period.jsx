import React, { useState } from 'react';

import { period } from '../constants/Component/date-picker';
import { px } from '../constants/Px';
// eslint-disable-next-line import/no-cycle
import { DatePicker, Switch } from '.';

export const AccessSettingsPeriod = ({ date, setDate }) => {
  const [toggle, setToggle] = useState(false);
  const [id, setId] = useState();
  /* const [value, setValue] = useState('1 час'); */
  const [show, setShow] = useState(false);
  /* const [dataPickerId, setDataPickerId] = useState(0); */

  const onChangeValue = value => {
    setDate({
      ...date,
      period: value,
    });
  };

  return (
    <div style={{ marginBottom: px(19) }}>
      <p style={{ fontSize: px(32), lineHeight: px(32) }}>Льготный</p>
      <p style={{ fontSize: px(32), lineHeight: px(32) }}>период на выезд</p>
      <p
        style={{ fontSize: px(15), lineHeight: px(20), marginBottom: px(19) }}
        className="font-normal"
      >
        Установите допустимое время на сборы и выезд без применения штрафа за поздний выезд
      </p>
      <div className="flex items-center justify-between">
        <div>
          <p style={{ fontSize: px(20), lineHeight: px(27) }} className="font-normal">
            Льготное время
          </p>
          <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
            Выезжайте с комфортом
          </p>
        </div>
        <div>
          <Switch toggle={toggle} setToggle={setToggle} />
        </div>
      </div>
      {toggle && (
        <div
          style={{
            gap: px(14),
          }}
          className="flex"
        >
          <div className="flex flex-col">
            <p
              style={{
                fontSize: px(15),
                lineHeight: px(20),
              }}
              className="font-normal opacity-50"
            >
              Период на сборы (выезд)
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
                    paddingBottom: px(20),
                  }}
                  className="font-normal  opacity-50"
                >
                  Время
                </p>
                <p
                  style={{
                    fontSize: px(20),
                    lineHeight: px(26),
                  }}
                  className="font-normal text-black"
                  onClick={() => setShow(true)}
                  aria-hidden
                >
                  {date?.period.period}
                </p>
                <hr
                  className="text-black opacity-30"
                  style={{
                    marginTop: px(5),
                  }}
                />
              </div>
            </div>
          </div>
          <DatePicker
            singleItem
            title="Период. Время"
            show={show}
            setShow={setShow}
            data={period}
            setPickerValue={onChangeValue}
            pickerValue={date.period}
            buttonTitle="Применить"
            isLine
          />
        </div>
      )}
    </div>
  );
};

export default AccessSettingsPeriod;
