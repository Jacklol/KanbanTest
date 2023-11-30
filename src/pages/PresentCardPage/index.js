import { useState } from 'react';
import { Checkbox, DatePicker, FooterDropdown, Main, SearchCard, Switch } from '../../components';
import { Icon } from '../../components/Icon';
import { px } from '../../constants/Px';
import { TypesIcon } from '../../types/TypesIcon';
import {
  blockTheAccountPageTimeData,
  getDaysInMonth,
  presentCard,
  selectionsDate,
  sort,
  timeDate,
} from '../../constants/Component';

export const PresentCardPage = () => {
  const [selectedOption, setSelectedOption] = useState('default');
  const date = new Date();
  const hour = date?.getHours();
  const currentYear = date.getFullYear();
  const currentMonth = date.getMonth();
  const currentDay = date.getDate();
  const [show, setShow] = useState(true);
  const [id, setId] = useState(null);
  const [toggle, setToggle] = useState(false);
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
    year: currentYear || '2023  ',
  });

  const openPicker = (value) => {
    setId(value);
    setShow(true);
  };

  return (
    <Main title='Вручить карту' light>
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
      <div
        style={{
          gap: px(39),
        }}
        className='flex flex-col'
      >
        <div
          className=' footer__dropdowns '
          style={{
            padding: `${px(0)} ${px(-15)}`,
            background: 'white',
          }}
        >
          {presentCard.map((item) => (
            <FooterDropdown
              label={item?.label}
              isDropdownIcon={item?.isDropdownIcon}
              color={'#000'}
              value={item?.value}
              options={item?.option}
              optionsColorBlack
              labelFontSize={item?.labelFontSize || 15}
              labelLineHeight={item?.labelLineHeight || 20}
              fill={'black'}
              paddingTop={item?.paddingTop || 24}
              paddingBottom={item?.paddingBottom || 26}
              borderBottom
              fontSize={15}
              lineHeight={20}
            >
              {item?.children && (
                <>
                  <p
                    style={{
                      fontSize: px(32),
                      lineHeight: px(32),
                    }}
                    className='font-light'
                  >
                    Открыть <br /> для бронирования
                  </p>
                  <p
                    style={{
                      fontSize: px(15),
                      lineHeight: px(20),
                    }}
                    className='font-normal'
                  >
                    Меняйте период, в зависимости от задач, условий, погоды и сезона:
                  </p>
                  <div className='flex justify-between items-center'>
                    <div className=''>
                      <p
                        className='font-normal'
                        style={{
                          fontSize: px(20),
                          lineHeight: px(26),
                        }}
                      >
                        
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

                    <Switch toggle={toggle} setToggle={setToggle} />
                  </div>
                  {
                    <>
                      <div
                        className='flex flex-row  '
                        style={{
                          gap: px(36),
                          marginBottom: px(13),
                        }}
                      >
                        {blockTheAccountPageTimeData.map((item) => (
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
                        {blockTheAccountPageTimeData.map((item, index) => (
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
                                  : `${endDate?.day}.${selectionsDate?.month?.indexOf(
                                      endDate?.month,
                                    )}.${String(endDate?.year).slice(2, 4)}`}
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
                  }
                </>
              )}
            </FooterDropdown>
          ))}
        </div>
      </div>
    </Main>
  );
};
