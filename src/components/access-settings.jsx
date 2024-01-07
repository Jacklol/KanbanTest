import React, { useState } from 'react';

import { Checkbox, Sector } from '../components';
import { px } from '../constants/Px';
import { TypesIcon } from '../types/TypesIcon';

const sectorModal = [
  {
    id: 100,
    price: '12470',
    type: TypesIcon.SECTOR,
    sectorNumber: 1,
    discount: 40,
  },
  {
    id: 101,
    price: '12470',
    type: TypesIcon.SECTOR,
    sectorNumber: 2,
  },
  {
    id: 102,
    price: '10650',
    type: TypesIcon.BUILDING,
    sectorNumber: 3,
  },
];

export const AccessSettings = ({ }) => {
  const [monday, setMonday] = useState();
  const [tuesday, setTuesday] = useState();
  const [wednesday, setWednesday] = useState();
  const [thursday, setThursday] = useState();
  const [friday, setFriday] = useState();
  const [saturday, setSaturday] = useState();
  const [sunday, setSunday] = useState();
  const [hide, setHide] = useState(true);

  return (
    <section className="container">
      <div>
        <p>A</p>
      </div>
      <div className="flex flex-wrap" style={{ gap: px(10) }}>
        {sectorModal?.map(item => (
          <Sector
            key={item?.id}
            sectorNumber={item?.sectorNumber}
            discount={item?.discount}
            type={item?.type}
            price={item?.price}
          />
        ))}
      </div>
      <div>
        <div className="flex justify-between">
          <p>Допуск</p>
          <div>
            <button type="button" onClick={() => {}}>
              скрыть
            </button>
          </div>
        </div>
        <p>Выберите периоды. Установите права и условия:</p>


        <div>
          <p style={{ fontSize: px(20), lineHeight: px(27) }} className="font-normal">
            Период
          </p>
          <p
            style={{ fontSize: px(15), lineHeight: px(20), marginBottom: px(4) }}
            className="font-normal"
          >
            Указать время действия
          </p>

          <div className="flex items-end justify-between" style={{ marginBottom: px(28) }}>
            <p
              style={{ fontSize: px(15), lineHeight: px(20), opacity: 0.5 }}
              className="font-normal"
            >
              День недели
            </p>
            <p style={{ fontSize: px(20), lineHeight: px(27) }} className="font-normal">
              Будни
            </p>
          </div>
          <div
            className="flex"
            style={{
              gap: px(10),
              marginBottom: px(31),
              paddingLeft: px(6.5),
              paddingRight: px(6.5),
            }}
          >
            <div className="flex flex-col items-center" style={{ gap: px(20) }}>
              <p style={{ fontSize: px(10), lineHeight: px(14) }}>п</p>
              <div>
                <Checkbox
                  checked={monday === 'workday'}
                  onChange={() => setMonday('workday')}
                  margin="0"
                />
              </div>
            </div>
            <div className="flex flex-col items-center" style={{ gap: px(20) }}>
              <p style={{ fontSize: px(10), lineHeight: px(14) }}>в</p>
              <div>
                <Checkbox
                  checked={tuesday === 'workday'}
                  onChange={() => setTuesday('workday')}
                  margin="0"
                />
              </div>
            </div>
            <div className="flex flex-col items-center" style={{ gap: px(20) }}>
              <p style={{ fontSize: px(10), lineHeight: px(14) }}>с</p>
              <div>
                <Checkbox
                  checked={wednesday === 'workday'}
                  onChange={() => setWednesday('workday')}
                  margin="0"
                />
              </div>
            </div>
            <div className="flex flex-col items-center" style={{ gap: px(20) }}>
              <p style={{ fontSize: px(10), lineHeight: px(14) }}>ч</p>
              <div>
                <Checkbox
                  checked={thursday === 'workday'}
                  onChange={() => setThursday('workday')}
                  margin="0"
                />
              </div>
            </div>
            <div className="flex flex-col items-center" style={{ gap: px(20) }}>
              <p style={{ fontSize: px(10), lineHeight: px(14) }}>п</p>
              <div>
                <Checkbox
                  checked={friday === 'workday'}
                  onChange={() => setFriday('workday')}
                  margin="0"
                />
              </div>
            </div>
            <div className="flex flex-col items-center" style={{ gap: px(20) }}>
              <p style={{ fontSize: px(10), lineHeight: px(14) }} className="font-normal">
                с
              </p>
              <div>
                <Checkbox
                  checked={saturday === 'workday'}
                  onChange={() => setSaturday('workday')}
                  margin="0"
                />
              </div>
            </div>
            <div className="flex flex-col items-center" style={{ gap: px(20) }}>
              <p style={{ fontSize: px(10), lineHeight: px(14) }} className="font-normal">
                в
              </p>
              <div>
                <Checkbox
                  checked={sunday === 'workday'}
                  onChange={() => setSunday('workday')}
                  margin="0"
                />
              </div>
            </div>
          </div>

          <div className="flex items-end justify-between" style={{ marginBottom: px(28) }}>
            <p
              style={{ fontSize: px(15), lineHeight: px(20), opacity: 0.5 }}
              className="font-normal"
            >
              День недели
            </p>
            <p style={{ fontSize: px(20), lineHeight: px(27) }} className="font-normal">
              Выходные
            </p>
          </div>
          <div
            className="flex"
            style={{
              gap: px(10),
              marginBottom: px(31),
              paddingLeft: px(6.5),
              paddingRight: px(6.5),
            }}
          >
            <div className="flex flex-col items-center" style={{ gap: px(20) }}>
              <p style={{ fontSize: px(10), lineHeight: px(14) }}>п</p>
              <div>
                <Checkbox
                  checked={monday === 'weekday'}
                  onChange={() => setMonday('weekday')}
                  margin="0"
                />
              </div>
            </div>
            <div className="flex flex-col items-center" style={{ gap: px(20) }}>
              <p style={{ fontSize: px(10), lineHeight: px(14) }}>в</p>
              <div>
                <Checkbox
                  checked={tuesday === 'weekday'}
                  onChange={() => setTuesday('weekday')}
                  margin="0"
                />
              </div>
            </div>
            <div className="flex flex-col items-center" style={{ gap: px(20) }}>
              <p style={{ fontSize: px(10), lineHeight: px(14) }}>с</p>
              <div>
                <Checkbox
                  checked={wednesday === 'weekday'}
                  onChange={() => setWednesday('weekday')}
                  margin="0"
                />
              </div>
            </div>
            <div className="flex flex-col items-center" style={{ gap: px(20) }}>
              <p style={{ fontSize: px(10), lineHeight: px(14) }}>ч</p>
              <div>
                <Checkbox
                  checked={thursday === 'weekday'}
                  onChange={() => setThursday('weekday')}
                  margin="0"
                />
              </div>
            </div>
            <div className="flex flex-col items-center" style={{ gap: px(20) }}>
              <p style={{ fontSize: px(10), lineHeight: px(14) }}>п</p>
              <div>
                <Checkbox
                  checked={friday === 'weekday'}
                  onChange={() => setFriday('weekday')}
                  margin="0"
                />
              </div>
            </div>
            <div className="flex flex-col items-center" style={{ gap: px(20) }}>
              <p style={{ fontSize: px(10), lineHeight: px(14) }} className="font-normal">
                с
              </p>
              <div>
                <Checkbox
                  checked={saturday === 'weekday'}
                  onChange={() => setSaturday('weekday')}
                  margin="0"
                />
              </div>
            </div>
            <div className="flex flex-col items-center" style={{ gap: px(20) }}>
              <p style={{ fontSize: px(10), lineHeight: px(14) }} className="font-normal">
                в
              </p>
              <div>
                <Checkbox
                  checked={sunday === 'weekday'}
                  onChange={() => setSunday('weekday')}
                  margin="0"
                />
              </div>
            </div>
          </div>




        </div>
      </div>
    </section>
  );
};

export default AccessSettings;
