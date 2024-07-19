import bgBlue from '@assets/images/bg-blue.jpg';
import { addDays } from 'date-fns';
import React, { useState } from 'react';

import { Modal } from '../../../shared';
import { px } from '../../../utils';
import { Calendar } from '../calendar';

const infoIcon = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="12.672"
    height="19.136"
    viewBox="0 0 12.672 19.136"
    style={{
      height: px(19.1),
      width: px(12.67),
    }}
  >
    <path
      id="Контур_3680"
      data-name="Контур 3680"
      d="M8.8-11.52Q7.776-9.888,6.784-8.352T5.024-5.488Q4.256-4.16,3.792-3.136A4.267,4.267,0,0,0,3.328-1.5a1.6,1.6,0,0,0,.16.752.593.593,0,0,0,.576.3A2.691,2.691,0,0,0,5.456-.912,10.919,10.919,0,0,0,7.008-2.1a19.43,19.43,0,0,0,1.6-1.632q.8-.912,1.5-1.792t1.264-1.664q.56-.784.912-1.264l.256.1q-.768,1.088-1.92,2.64A29.323,29.323,0,0,1,8.032-2.688,15.456,15.456,0,0,1,5.312-.4,5.126,5.126,0,0,1,2.528.384,2.523,2.523,0,0,1,.544-.368a3.036,3.036,0,0,1-.672-2.1A7.728,7.728,0,0,1,1.1-6.064q1.232-2.16,3.12-5.328ZM7.168-16.512A2.158,2.158,0,0,1,7.824-18.1a2.158,2.158,0,0,1,1.584-.656,2.158,2.158,0,0,1,1.584.656,2.158,2.158,0,0,1,.656,1.584,2.158,2.158,0,0,1-.656,1.584,2.158,2.158,0,0,1-1.584.656,2.158,2.158,0,0,1-1.584-.656A2.158,2.158,0,0,1,7.168-16.512Z"
      transform="translate(0.128 18.752)"
      fill="#fff"
    />
  </svg>
);

const maintanenceIcon = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20.565"
    height="20.565"
    viewBox="0 0 20.565 20.565"
    style={{
      height: px(20.56),
      width: px(20.56),
    }}
  >
    <g id="wrench_icon-icons.com_71045" transform="matrix(0.966, -0.259, 0.259, 0.966, 0, 4.345)">
      <path
        id="Контур_13349"
        data-name="Контур 13349"
        d="M16.446,13.412,8.894,6.939A4.725,4.725,0,0,0,3.351.2L6.079,2.932a1.053,1.053,0,0,1,0,1.484L4.415,6.08a1.053,1.053,0,0,1-1.484,0L.2,3.352A4.724,4.724,0,0,0,6.938,8.895l6.473,7.552a.959.959,0,0,0,1.425.055L16.5,14.837A.959.959,0,0,0,16.446,13.412Z"
        transform="translate(0)"
      />
    </g>
  </svg>
);

export const CalendarModal = props => {
  const [controller, setController] = useState(null);
  const [calendarValue, setCalendarValue] = useState({
    startDate: new Date(),
    endDate: addDays(new Date(), 2),
  });

  return (
    <Modal {...props}>
      <img
        src={bgBlue}
        alt="bg-blue"
        style={{
          width: px(320),
          height: '100%',
          position: 'fixed',
          zIndex: -1,
        }}
      />
      <div
        style={{
          paddingLeft: px(23),
          paddingRight: px(23),
          paddingTop: px(23),
        }}
      >
        <div className="flex justify-between">
          <button type="button" onClick={() => controller?.clear()}>
            clear
          </button>
          <button type="button" onClick={() => controller?.jumpToDate(new Date())}>
            go to today
          </button>
          <button type="button" onClick={() => controller?.jumpToDate(new Date(2025, 7, 23))}>
            go to 23.08.2025
          </button>
        </div>
        <Calendar
          startTime="6:00"
          endTime="8:00"
          multiple
          // example of controlled calendar component
          value={calendarValue}
          // ownerView
          // horizontal
          onController={setController}
          onChange={e => {
            console.log('CALENDAR ON CHANGE', e);
            setCalendarValue(e);
          }}
          onWeekChange={e => console.log('CALENDAR ON WEEK CHANGE', e)}
          events={[
            {
              id: 1,
              startDate: new Date(2024, 5, 26, 13),
              endDate: new Date(2024, 5, 28, 21),
              onClick: () => console.log('EVENT 1'),
              color: '#FE00FF',
              icon: () => infoIcon,
              canBookFirstDay: true,
              canBookLastDay: false,
              canOwnerBook: true,
            },
            {
              id: 2,
              startDate: new Date(2024, 6, 23, 9),
              endDate: new Date(2024, 6, 27, 17),
              onClick: () => console.log('EVENT 2'),
              color: '#FAFA06',
              icon: () => maintanenceIcon,
              canBookFirstDay: true,
              canBookLastDay: true,
              canOwnerBook: true,
            },
            {
              id: 3,
              startDate: new Date(2024, 7, 16, 9),
              endDate: new Date(2024, 7, 16, 17),
              onClick: () => console.log('EVENT 3'),
              color: '#FE00FF',
              icon: () => infoIcon,
              canBookFirstDay: false,
              canBookLastDay: true,
              canOwnerBook: true,
            },
            { id: 4, startDate: new Date(2024, 6, 2), endDate: new Date(2024, 6, 2) },
            { id: 5, startDate: new Date(2024, 6, 11), endDate: new Date(2024, 6, 13) },
          ]}
        />
      </div>
    </Modal>
  );
};

export default CalendarModal;
