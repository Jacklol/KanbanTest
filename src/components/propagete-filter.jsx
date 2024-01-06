import React from 'react';
import { px } from '../constants/Px';

export const PropageteFilter = () => {
  return (
    <>
      <p className="font-light" style={{ fontSize: px(32), lineHeight: px(43) }}>
        Размножить
      </p>
      <p className="font-normal" style={{ fontSize: px(15), lineHeight: px(20) }}>
        Создайте сразу несколько похожих объектов для экономии времени если у вас таких
        большинство. Затем выберите непохожие и внесите индивидуальные изменения в фильтре
      </p>

      <div style={{ marginTop: px(20) }}>
        <p
          className="font-normal opacity-50"
          style={{ fontSize: px(20), lineHeight: px(26), marginBottom: px(15) }}
        >
          Указать интервал
        </p>
        <div className="flex flex-row" style={{ gap: px(77) }}>
          <div>
            <p
              className="font-normal opacity-50"
              style={{ fontSize: px(15), lineHeight: px(20), paddingBottom: px(13) }}
            >
              Начало
              <br />
              От номера
            </p>
            <p
              className="font-normal"
              style={{ fontSize: px(20), lineHeight: px(26), paddingBottom: px(5) }}
            >
              1
            </p>
            <hr className="opacity-30" style={{ width: px(34) }} />
          </div>
          <div>
            <p
              className="font-normal opacity-50"
              style={{ fontSize: px(15), lineHeight: px(20), paddingBottom: px(13) }}
            >
              {' '}
              Конец
              <br />
              От номера
            </p>
            <p
              className="font-normal"
              style={{ fontSize: px(20), lineHeight: px(26), paddingBottom: px(5) }}
            >
              100
            </p>
            <hr className="opacity-30" style={{ width: px(34) }} />
          </div>
        </div>
      </div>

    </>
  );
};

export default PropageteFilter;