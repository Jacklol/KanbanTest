import React, { useContext, useEffect, useState } from 'react';
import Picker from 'react-mobile-picker';

import { getData, selectionsDate } from '../constants/Component';
import { numberPx, px } from '../constants/Px';
import Button from './button';
import DraggableModal from './draggable-modal';
import { StateContext } from './state-provider';

export const DatePicker = ({
  show,
  setShow,
  pickerValue,
  setPickerValue,
  data,
  isDate,
  title,
  buttonTitle,
  singleItem,
  isDocumentType,
  isDatePeriod,
  date,
  documentTupe,
  id,
  onClick,
  changeDocumentTupe,
}) => {
  // const current = new Date();
  // const currentYear = current.getFullYear();
  // const currentMonth = current.getMonth();
  // const currentDay = current.getDate();

  const { dragControls } = useContext(StateContext);
  let modifierData = isDate ? getData(pickerValue) : data;
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  // const [documentTupe, setDocumentTupe] = useState('');
  // const [date, setDate] = useState({
  //   startDate: {
  //     day: `${currentDay}` || '1',
  //     month: selectionsDate?.month[currentMonth] || 'Январь',
  //     year: `${currentYear}` || '2023',
  //   },
  //   endDate: {
  //     day: `${currentDay}` || '1',
  //     month: selectionsDate?.month[currentMonth] || 'Январь',
  //     year: `${currentYear}` || '2023',
  //   },
  // });

  // const [id, setId] = useState(0);

  // const onClick = (value, isButton) => {
  //   if (id === 1) {
  //     setDate({ ...date, endDate: value });
  //     setId(0);
  //     isButton && setShow(false);
  //   } else {
  //     setDate({ ...date, startDate: value });
  //     setId(1);
  //   }
  // };

  // const changeDocumentTupe = (value) => {
  //   setDocumentTupe(value);
  // };

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const test = ['TXT (1C)', 'EXCEL', 'PDF'];

  return (
    <DraggableModal
      show={show}
      onClose={() => {
        setShow(false);
      }}
    >
      {title && (
        <p
          style={{
            fontSize: px(20),
            lineHeight: px(26),
            marginTop: px(2),
            marginBottom: px(12),
          }}
          onPointerDown={(e) => {
            dragControls.start(e);
          }}
          className='font-light text-center'
        >
          {title}
        </p>
      )}
      <hr className='opacity-30 text-[black]' />
      <div
        style={{
          padding: `${px(35)} ${px(15)} ${px(49)} ${px(15)}`,
        }}
      >
        <Picker
          style={{
            display: 'flex',
            justifyContent: 'space-between',
          }}
          itemHeight={numberPx(43)}
          height={numberPx(216)}
          value={pickerValue}
          onChange={setPickerValue}
        >
          {Object.keys(modifierData).map((name, index) => {
            return (
              <Picker.Column
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems:
                    singleItem || index === 1 ? 'center' : index === 0 ? 'start' : index === 2,
                }}
                key={name}
                name={name}
              >
                {modifierData?.[name].map((option) => (
                  <Picker.Item
                    key={option}
                    value={option}
                    style={{
                      justifyContent: isDate && index === 0 ? 'flex-start' : 'flex-end',
                      fontSize: px(32),
                      lineHeight: px(20),
                      height: px(43),
                      width: isDate && index === 0 && px(140.08),
                    }}
                  >
                    {({ selected }) => (
                      <div
                        style={{
                          color: '#000000',
                          fontSize: px(32),
                          lineHeight: px(20),
                          height: px(43),
                          display: 'flex',
                          alignItems: 'center',
                          textAlign: isDate && index === 0 && 'left',
                          opacity: selected ? '1' : '0.2',
                        }}
                      >
                        {option}
                      </div>
                    )}
                  </Picker.Item>
                ))}
              </Picker.Column>
            );
          })}
        </Picker>
        {isDocumentType && (
          <div
            style={{
              gap: px(10),
              marginTop: px(13),
            }}
            className='flex'
          >
            {test.map((item) => (
              <div
                style={{
                  height: px(40),
                  fontSize: px(20),
                  lineHeight: px(26),
                }}
                className={`flex border-solid border-[1px] ${
                  item === documentTupe ? 'border-[#0A84FE]' : 'border-black'
                } border-opacity-30 w-full items-center justify-center font-normal`}
                onClick={() => {
                  changeDocumentTupe(item);
                }}
                key={item}
              >
                {item}
              </div>
            ))}
          </div>
        )}

        {isDatePeriod && (
          <div
            style={{
              gap: px(10),
              marginTop: px(13),
            }}
            className='flex'
          >
            {Array?.from({ length: 2 }, (_, index) => (
              <div
                style={{
                  height: px(40),
                  fontSize: px(20),
                  lineHeight: px(26),
                }}
                className={`flex border-solid border-[1px] ${
                  id === index ? 'border-[#0A84FE]' : 'border-black'
                } border-opacity-30 w-full items-center justify-center font-normal`}
                onClick={() => {
                  onClick(pickerValue);
                }}
                key={index}
              >
                {index === id
                  ? `${
                      +pickerValue?.day < 10 ? '0' + pickerValue?.day : pickerValue?.day
                    } ${pickerValue?.month?.substring(0, 3)?.toLowerCase()} ${pickerValue?.year}`
                  : index === 0
                  ? `${
                      +date?.startDate?.day < 10 ? '0' + date?.startDate?.day : date?.startDate?.day
                    } ${date?.startDate?.month?.substring(0, 3)?.toLowerCase()} ${
                      date?.startDate?.year
                    }`
                  : `${
                      +date?.endDate?.day < 10 ? '0' + date?.endDate?.day : date?.endDate?.day
                    } ${date?.endDate?.month?.substring(0, 3)?.toLowerCase()} ${
                      date?.endDate?.year
                    }`}
              </div>
            ))}
          </div>
        )}

        {buttonTitle && !isDatePeriod && (
          <Button
            className='border-solid border-[#dddddd] border-[1px] w-full'
            marginTop={63}
            height={60}
            borderRadius={0}
            onClick={() => {
              setShow(false);
            }}
          >
            Применить
          </Button>
        )}
        {buttonTitle && isDatePeriod && (
          <Button
            className='border-solid border-[#dddddd] border-[1px] w-full'
            marginTop={isDatePeriod || isDocumentType ? 10 : 63}
            height={60}
            borderRadius={0}
            onClick={() => {
              onClick(pickerValue, true);
            }}
          >
            Применить
          </Button>
        )}
      </div>
    </DraggableModal>
  );
};

export default DatePicker;
