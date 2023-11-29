import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CustomAlert, DatePicker, Main } from '../../components';
import Checkbox from '../../components/checkbox';
import StyledInput from '../../components/styled-input';
import Switch from '../../components/switch';
import {
  getDaysInMonth,
  selectionsDate,
  blockTheAccountPageTimeData as timeData,
  timeDate,
} from '../../constants/Component';
import { px } from '../../constants/Px';
import { useDispatch } from 'react-redux';
import { blockEvent } from '../../actions/event';

export const BlockTheAccountPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const date = new Date();
  const hour = date?.getHours();
  const currentYear = date.getFullYear();
  const currentMonth = date.getMonth();
  const currentDay = date.getDate();

  const [value, setValue] = useState();
  const [show, setShow] = useState(false);
  const [isChecked, setIsChecked] = useState(false);
  const [toggle, setToggle] = useState(false);
  const [id, setId] = useState(null);
  const [time, setTime] = useState({
    hour: `${hour}:00` || '1',
  });
  const [startDate, setStartDate] = useState({
    day: `${currentDay}` || '1',
    month: selectionsDate?.month[currentMonth] || 'Январь',
    year: `${currentYear}` || '2023',
  });

  const [endTime, setEndTime] = useState({
    hour: `${hour}:00` || '1',
  });
  const [endDate, setEndDate] = useState({
    day: currentDay || '1',
    month: selectionsDate?.month[currentMonth] || 'Январь',
    year: currentYear || '2023',
  });

  const changeHandler = (e) => {
    setValue(e.target.value);
  };

  const openPicker = (value) => {
    setId(value);
    setShow(true);
  };

  const onClickButtonClose = () => {
    setToggle(false);
  };

  const onClickButtonSubmit = () => {
    dispatch(
      blockEvent({
        eventId: 1,
        blockStartsAt: `${startDate?.year}-${selectionsDate?.month?.indexOf(startDate?.month)}-${
          startDate?.day
        }T${time?.hour}:00`,
        blockEndsAt: `${endDate?.year}-${selectionsDate?.month?.indexOf(endDate?.month)}-${
          endDate?.day
        }T${endTime?.hour}:00`,
        blockMessage: value,
      }),
    );
    navigate('/holiday', {
      state: {
        time,
        startDate,
        endTime,
        endDate,
        text: value,
      },
    });
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <Main title='Заблокировать кабинет' light lineHeight={32}>
      <DatePicker
        singleItem={id === 1 || id === 3}
        title='Календарь'
        setShow={setShow}
        show={show}
        isDate={id === 2 || (id === 4 && true)}
        data={
          id === 2 || id === 4
            ? {
                ...selectionsDate,
                day: selectionsDate?.day?.slice(
                  0,
                  1 +
                    getDaysInMonth(
                      startDate?.year,
                      selectionsDate?.month?.indexOf(startDate?.month) + 1,
                    ),
                ),
              }
            : timeDate
        }
        setPickerValue={
          id === 1
            ? setTime
            : id === 2
            ? setStartDate
            : id === 3
            ? setEndTime
            : id === 4
            ? setEndDate
            : () => {}
        }
        pickerValue={
          id === 1 ? time : id === 2 ? startDate : id === 3 ? endTime : id === 4 ? endDate : ''
        }
        buttonTitle='Применить'
      />
      <p
        className='font-normal'
        style={{
          fontSize: px(15),
          lineHeight: px(20),
        }}
      >
        Временно запретить просмотр страницы, и ввод надписи на входе:
      </p>
      <div
        style={{
          paddingTop: px(16),
          paddingBottom: px(17),
        }}
      >
        <StyledInput
          textOpacity={50}
          placeholderOpacity={50}
          title={'Ваша надпись на входе'}
          value={value}
          onChange={(e) => changeHandler(e)}
          placeholder={'Введите текст (не > 60 зн.)'}
        />
      </div>

      <div className='flex flex-row items-center '>
        <div
          style={{
            paddingRight: px(17),
            marginBottom: px(10),
          }}
        >
          <p
            className='font-normal'
            style={{
              fontSize: px(20),
              lineHeight: px(26),
            }}
          >
            Заблокировать
          </p>
          <p
            className='font-normal'
            style={{
              fontSize: px(15),
              lineHeight: px(20),
            }}
          >
            Указать период
          </p>
        </div>
        <Checkbox onChange={(e) => setIsChecked(e.target.checked)} checked={isChecked} />
        <div
          style={{
            paddingLeft: px(36),
          }}
        >
          <Switch disabled={!value} toggle={toggle} setToggle={setToggle} />
        </div>
      </div>
      {isChecked && (
        <>
          <div
            className='flex flex-row  '
            style={{
              gap: px(36),
              marginBottom: px(13),
            }}
          >
            {timeData.map((item) => (
              <>
                <div>
                  <p
                    className='font-normal opacity-50'
                    style={{
                      fontSize: px(15),
                      lineHeight: px(20),
                    }}
                  >
                    {item.title}
                  </p>
                  <div
                    className='flex flex-row'
                    style={{
                      gap: px(15),
                    }}
                  >
                    <p
                      className='font-normal opacity-50'
                      style={{
                        fontSize: px(15),
                        lineHeight: px(20),
                      }}
                    >
                      {item.timeTitle}
                    </p>
                    <p
                      className='font-normal opacity-50'
                      style={{
                        fontSize: px(15),
                        lineHeight: px(20),
                      }}
                    >
                      {item.dataTitle}
                    </p>
                  </div>
                </div>
              </>
            ))}
          </div>
          <div
            className='flex flex-row'
            style={{
              gap: px(14),
            }}
          >
            {timeData.map((item, index) => (
              <div
                className='flex flex-row'
                style={{
                  gap: px(10),
                }}
                key={index}
              >
                <div>
                  <p
                    className='font-normal'
                    style={{
                      fontSize: px(20),
                      lineHeight: px(26),
                    }}
                    onClick={() => {
                      openPicker(index === 0 ? 1 : 3);
                    }}
                  >
                    {index === 0 ? `${time?.hour}` : `${endTime?.hour}`}
                  </p>
                  <hr
                    className='text-black opacity-30'
                    style={{
                      marginTop: px(5),
                    }}
                  />
                </div>
                <div>
                  <p
                    className='font-normal'
                    style={{
                      fontSize: px(20),
                      lineHeight: px(26),
                    }}
                    onClick={() => {
                      openPicker(index === 0 ? 2 : 4);
                    }}
                  >
                    {index === 0
                      ? `${startDate?.day}.${
                          selectionsDate?.month?.indexOf(startDate?.month) + 1
                        }.${String(startDate?.year).slice(2, 4)}`
                      : `${endDate?.day}.${selectionsDate?.month?.indexOf(endDate?.month)}.${String(
                          endDate?.year,
                        ).slice(2, 4)}`}
                  </p>
                  <hr
                    className='text-black opacity-30'
                    style={{
                      marginTop: px(5),
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </>
      )}
      {toggle && (
        <CustomAlert
          onClickButtonSubmit={onClickButtonSubmit}
          onClickButtonClose={onClickButtonClose}
          title={'Временно заблокировать кабинет??'}
          buttonLeftText={'Отмена'}
          buttonRightText={'Да'}
        />
      )}
    </Main>
  );
};
