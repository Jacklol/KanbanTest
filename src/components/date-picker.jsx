import { format } from 'date-fns';
import { ru } from 'date-fns/locale';
import React, { useEffect, useState } from 'react';
import Picker from 'react-mobile-picker';
import { useLocation } from 'react-router';

import { getData } from '../constants/Component';
import { saveEmptyFile } from '../constants/Function';
import { numberPx, px } from '../constants/Px';
import { Button } from './button';
import { Modal } from './portals';

const formatDate = dateObj => {
  if (!dateObj || !dateObj.day || !dateObj.month || !dateObj.year) return '';
  const monthMap = {
    январь: 0,
    февраль: 1,
    март: 2,
    апрель: 3,
    май: 4,
    июнь: 5,
    июль: 6,
    август: 7,
    сентябрь: 8,
    октябрь: 9,
    ноябрь: 10,
    декабрь: 11,
  };
  const monthIndex = monthMap[dateObj.month.toLowerCase()];
  const dateInstance = new Date(Number(dateObj.year), monthIndex, Number(dateObj.day));
  return format(dateInstance, 'dd MMM yyyy', { locale: ru });
};

export const DatePicker = ({
  show,
  setShow,
  data,
  isDate,
  title,
  buttonTitle,
  singleItem,
  isDocumentType,
  isDatePeriod,
  date,
  id,
  onClick,
  closeWithParams,
  isCloseWithParams,
  changeDocumentType,
  setDataPickerId,
  isLine,
  period,
  pickerValue: value,
  setPickerValue: onChange,
  onSubmit,
  defaultValue = {},
  isData,
  withoutPreviousDates,
}) => {
  const { pathname } = useLocation();
  const [internalValue, setInternalValue] = useState(defaultValue);
  const pickerValue = value ?? internalValue ?? defaultValue;
  const handlePickerChange = newValue => {
    if (!value) setInternalValue(newValue);
    if (onChange) onChange(newValue);
  };

  useEffect(() => {
    if (!internalValue) setInternalValue(defaultValue);
  }, [defaultValue, internalValue]);

  const modifierData = isDate && !isData ? getData(pickerValue) : data;

  console.log('modifierData', modifierData);

  if (withoutPreviousDates && modifierData) {
    const today = new Date();
    const monthMap = {
      Январь: 0,
      Февраль: 1,
      Март: 2,
      Апрель: 3,
      Май: 4,
      Июнь: 5,
      Июль: 6,
      Август: 7,
      Сентябрь: 8,
      Октябрь: 9,
      Ноябрь: 10,
      Декабрь: 11,
    };
    const selectedYear =
      pickerValue && pickerValue.year ? Number(pickerValue.year) : today.getFullYear();

    if (modifierData.year) {
      modifierData.year = modifierData.year.filter(y => Number(y) >= today.getFullYear());
    }

    if (modifierData.month && selectedYear === today.getFullYear()) {
      modifierData.month = modifierData.month.filter(m => monthMap[m] >= today.getMonth());
    }

    if (modifierData.day) {
      const selectedMonthName =
        pickerValue && pickerValue.month
          ? pickerValue.month
          : modifierData.month && modifierData.month[0];
      const selectedMonthIndex =
        monthMap[selectedMonthName] === undefined ? today.getMonth() : monthMap[selectedMonthName];
      if (selectedYear === today.getFullYear() && selectedMonthIndex === today.getMonth()) {
        modifierData.day = modifierData.day.filter(d => Number(d) >= today.getDate());
      }
    }
  }

  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const [type, setType] = useState('');

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleClick = () => {
    if (isDatePeriod) {
      // if (id === 1) saveEmptyFile(type);
      if (onSubmit) {
        onSubmit(pickerValue, true);
      } else if (onClick) {
        onClick(pickerValue, true);
      }
      setShow(false);
    } else if (isDocumentType && pickerValue?.statistic === 'Выбрать период') {
      setType(pickerValue?.documentType);
      setDataPickerId(prev => prev + 1);
    } else if (isDocumentType) {
      saveEmptyFile(pickerValue?.documentType);
      setShow(false);
    } else {
      if (onSubmit) {
        onSubmit(pickerValue);
      }
      setShow(false);
    }
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <Modal
      isOpen={show}
      title={title}
      isLine={isLine}
      onClose={() => {
        if (isCloseWithParams) closeWithParams(pickerValue);
        else setShow(false);
      }}
    >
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
          onChange={handlePickerChange}
        >
          {Object?.keys(modifierData)?.map((name, index) => (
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
              {modifierData?.[name]?.map(option => (
                <Picker.Item
                  key={option}
                  value={option}
                  style={{
                    justifyContent:
                      isDate && index === 0 ? 'flex-start' : period ? 'center' : 'flex-end',
                    fontSize: px(32),
                    lineHeight: px(20),
                    height: px(43),
                    minWidth: period ? px(80) : 0,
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
          ))}
        </Picker>
        {isDocumentType && (
          <div
            style={{
              gap: px(10),
              marginTop: px(13),
            }}
            className="flex"
          >
            {['TXT (1C)', 'EXCEL', 'PDF'].map(item => (
              <div
                aria-hidden
                style={{
                  height: px(40),
                  fontSize: px(20),
                  lineHeight: px(26),
                }}
                className={`flex border-[1px] border-solid ${
                  item === pickerValue?.documentType ? 'border-[#0A84FE]' : 'border-black'
                } w-full items-center justify-center border-opacity-30 font-normal`}
                onClick={() => {
                  changeDocumentType(item);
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
            className="flex"
          >
            {Array.from({ length: 2 }, (_, index) => (
              <div
                aria-hidden
                style={{
                  height: px(40),
                  fontSize: px(20),
                  lineHeight: px(26),
                }}
                className={`flex border-[1px] border-solid ${
                  id === index
                    ? 'border-[2px] border-[#0A84FE] border-opacity-100'
                    : 'border-black border-opacity-30'
                } w-full items-center justify-center  font-normal`}
                onClick={() => {
                  onClick(pickerValue, index);
                }}
                key={index}
              >
                {/* {index === id
                  ? formatDate(pickerValue)
                  : */}
                {index === 0 ? formatDate(date?.start) : formatDate(date?.end)}
              </div>
            ))}
          </div>
        )}

        {buttonTitle && (
          <Button
            className="w-full border-[1px] border-solid border-[#dddddd]"
            marginTop={isDatePeriod || isDocumentType ? 10 : 63}
            height={60}
            borderRadius={0}
            onClick={handleClick}
          >
            Применить
          </Button>
        )}
      </div>
    </Modal>
  );
};

export default DatePicker;
