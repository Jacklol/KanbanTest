/* eslint-disable no-shadow */
import React, { useState } from 'react';

import { Switch } from '../../../../../../../components';
import { period } from '../../../../../../../constants/Component/date-picker';
import { px } from '../../../../../../../constants/Px';
import { Picker } from '../../../../../../shared';
import { useUserProfile } from '../../../../../hooks';

export const AccessSettingsPeriod = ({ pause }) => {
  const [show, setShow] = useState(false);

  const {
    data: { allowanceGroup },
    setData: setUserProfile,
  } = useUserProfile();

  const setAllownaceGroup = payload => {
    setUserProfile({
      allowanceGroup: {
        ...allowanceGroup,
        ...payload,
      },
    });
  };

  const { prefDeparture, isPrefDeparture } = allowanceGroup || {};

  return (
    <div style={{ marginBottom: px(19) }}>
      <p style={{ fontSize: px(32), lineHeight: px(32) }}>
        {pause ? 'Пауза между бронированием' : 'Льготный период на выезд'}
      </p>
      <p
        style={{ fontSize: px(15), lineHeight: px(20), marginBottom: px(19) }}
        className="font-normal"
      >
        {pause
          ? 'Установите свободный час на уборку, обслуживание или другие работы, между бронированием'
          : 'Установите допустимое время на сборы и выезд без применения штрафа за поздний выезд'}
      </p>
      <div className="flex items-center justify-between">
        <div>
          <p style={{ fontSize: px(20), lineHeight: px(27) }} className="font-normal">
            {pause ? 'Делать паузу' : 'Льготное время'}
          </p>
          <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
            {pause ? 'Пропускать в календаре' : 'Выезжайте с комфортом'}
          </p>
        </div>
        <div>
          <Switch // TODO
            toggle={isPrefDeparture}
            setToggle={isPrefDeparture => setAllownaceGroup({ isPrefDeparture })}
          />
        </div>
      </div>
      {isPrefDeparture && (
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
              {pause ? 'Период между бронированием' : 'Период на сборы (выезд)'}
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
                  {prefDeparture || '1 час'}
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
          <Picker // TODO
            singleItem
            title="Период. Время"
            show={show}
            onClose={() => setShow(false)}
            data={{
              prefDeparture: period.period,
            }}
            onChange={({ prefDeparture }) => setAllownaceGroup({ prefDeparture })}
            value={{
              prefDeparture,
            }}
            button
            isLine
          />
        </div>
      )}
    </div>
  );
};

export default AccessSettingsPeriod;
