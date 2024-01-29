import React, { useState } from 'react';

import { DatePicker, FooterDropdown, Main, Switch } from '../../components';
import {
  blockTheAccountPageTimeData,
  getDaysInMonth,
  presentCard,
  selectionsDate,
  timeDate,
} from '../../constants/Component';
import { px } from '../../constants/Px';

export const PresentCardPage = () => {
  const date = new Date();
  const hour = date?.getHours();
  const currentYear = date.getFullYear();
  const currentMonth = date.getMonth();
  const currentDay = date.getDate();
  const [show, setShow] = useState(false);
  const [id, setId] = useState(null);
  const [toggle, setToggle] = useState(false);
  const [block, setBlock] = useState(false);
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
    day: `${currentDay}` || '1',
    month: selectionsDate?.month[currentMonth] || 'Январь',
    year: `${currentYear}` || '2023  ',
  });

  const openPicker = value => {
    setId(value);
    setShow(true);
  };

  return (
    <Main title="Вручить карту" light>
      <DatePicker
        singleItem={id === 1 || id === 3}
        title="Календарь"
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
        buttonTitle="Применить"
        isLine
      />
      {/* <AddLoyalCard
        cardId={card?.id}
        cardDiscount={`${card?.cardDiscount}%`}
        name={card?.name}
        validity={formatDateForCardGet(card?.endMonth, card?.endDay)}
      /> */}
      <div
        style={{
          gap: px(39),
        }}
        className="flex flex-col"
      >
        <div
          className=" footer__dropdowns "
          style={{
            padding: `${px(0)} ${px(-15)}`,
            background: 'white',
          }}
        >
          {presentCard.map(item => (
            <FooterDropdown
              label={item?.label}
              isDropdownIcon={item?.isDropdownIcon}
              color="#000"
              value={item?.value}
              options={item?.option}
              optionsColorBlack
              labelFontSize={item?.labelFontSize || 15}
              labelLineHeight={item?.labelLineHeight || 20}
              fill="black"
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
                      paddingBottom: px(10),
                    }}
                    className="font-light"
                  >
                    Открыть <br /> для бронирования
                  </p>
                  <p
                    style={{
                      fontSize: px(15),
                      lineHeight: px(20),
                    }}
                    className="font-normal"
                  >
                    Меняйте период, в зависимости от задач, условий, погоды и сезона:
                  </p>

                  <div
                    style={{
                      paddingTop: px(33),
                      paddingBottom: px(15),
                    }}
                    className="flex w-full items-center justify-between"
                  >
                    <div>
                      <p
                        className="font-normal"
                        style={{
                          fontSize: px(20),
                          lineHeight: px(26),
                        }}
                      >
                        Открыть
                      </p>
                      <p
                        className="font-normal"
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

                  <div
                    style={{
                      gap: px(14),
                    }}
                    className="flex"
                  >
                    {blockTheAccountPageTimeData.map(item => (
                      <div key={item?.id} className="flex flex-col">
                        <p
                          style={{
                            fontSize: px(15),
                            lineHeight: px(20),
                          }}
                          className="font-normal  opacity-50"
                        >
                          {item?.title}
                        </p>

                        <div
                          style={{
                            gap: px(10),
                            paddingBottom: px(20),
                          }}
                          className="flex flex-row"
                        >
                          {item?.data?.map(el => (
                            <div key={el?.id}>
                              <p
                                style={{
                                  fontSize: px(15),
                                  lineHeight: px(20),
                                  paddingBottom: px(20),
                                }}
                                className="font-normal  opacity-50"
                              >
                                {el?.subTitle}
                              </p>
                              <p
                                style={{
                                  fontSize: px(20),
                                  lineHeight: px(26),
                                }}
                                className="font-normal text-black"
                                onClick={() => {
                                  openPicker(el?.id);
                                }}
                              >
                                {el?.id === 1
                                  ? `${time?.hour < 10 ? `0${time?.hour}` : time?.hour}`
                                  : el?.id === 3
                                    ? `${endTime?.hour < 10 ? `0${endTime?.hour}` : endTime?.hour}`
                                    : el?.id === 2
                                      ? `${
                                          +startDate?.day < 10
                                            ? `0${startDate?.day}`
                                            : startDate?.day
                                        }.${
                                          selectionsDate?.month?.indexOf(startDate?.month) + 1 < 10
                                            ? `0${
                                                selectionsDate?.month?.indexOf(startDate?.month) + 1
                                              }`
                                            : selectionsDate?.month?.indexOf(startDate?.month) + 1
                                        }.${String(startDate?.year).slice(2, 4)}`
                                      : `${
                                          +endDate?.day < 10 ? `0${endDate?.day}` : endDate?.day
                                        }.${
                                          selectionsDate?.month?.indexOf(endDate?.month) + 1 < 10
                                            ? `0${
                                                selectionsDate?.month?.indexOf(endDate?.month) + 1
                                              }`
                                            : selectionsDate?.month?.indexOf(endDate?.month) + 1
                                        }.${String(endDate?.year).slice(2, 4)}`}
                              </p>
                              <hr
                                className="text-black opacity-30"
                                style={{
                                  marginTop: px(5),
                                }}
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  <p
                    className="font-light"
                    style={{
                      fontSize: px(32),
                      lineHeight: px(32),
                    }}
                  >
                    Заблокировать временно
                  </p>
                  <p
                    className="font-normal"
                    style={{
                      fontSize: px(15),
                      lineHeight: px(20),
                    }}
                  >
                    Вы можете временно приостановить действие клубной карты, услуг или бронирование
                    по ней
                  </p>
                  <div
                    style={{
                      paddingTop: px(35),
                    }}
                    className="flex w-full items-center justify-between"
                  >
                    <div>
                      <p
                        className="font-normal"
                        style={{
                          fontSize: px(20),
                          lineHeight: px(26),
                        }}
                      >
                        Заблокировать
                      </p>
                      <p
                        className="font-normal"
                        style={{
                          fontSize: px(15),
                          lineHeight: px(20),
                        }}
                      >
                        Указать период
                      </p>
                    </div>

                    <Switch toggle={block} setToggle={setBlock} />
                  </div>
                </>
              )}
            </FooterDropdown>
          ))}
        </div>
      </div>
    </Main>
  );
};
