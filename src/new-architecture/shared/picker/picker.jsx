import React, { useEffect, useState } from 'react';
import PickerComponent from 'react-mobile-picker';

import { getData } from '../../../constants/Component';
import { saveEmptyFile } from '../../../constants/Function';
import { numberPx, px } from '../../utils';
import { Button } from '../button';
// eslint-disable-next-line import/no-cycle
import { Modal } from '../modal';

export const Picker = ({
  value: defaultValue,
  onChange,
  data,
  button,
  singleItem,
  isDocumentType,
  period,
  id,
  onClick,
  changeDocumentType,
  onClose,
  type,
  group,
  dontSetDefaultValue,
  ...rest
}) => {
  const modifierData = type === 'date' ? getData(defaultValue) : data;
  const [fileType, setFileType] = useState('');
  const [value, setValue] = useState(defaultValue);

  useEffect(() => {
    if (dontSetDefaultValue) return;
    setValue(defaultValue);
  }, [defaultValue, dontSetDefaultValue]);

  useEffect(() => {
    if (onChange && group) {
      onChange(value);
    }
  }, [value, onChange, group]);

  const formatDate = date => {
    const day = +date.day < 10 ? `0${date.day}` : date.day;
    const month = date.month.slice(0, 3).toLowerCase();
    return `${day} ${month} ${date.year}`;
  };

  const handleClick = async () => {
    if (onChange) await onChange(value);

    if (type === 'datePeriod') {
      if (id === 1) {
        saveEmptyFile(fileType);
      }
      onClick(value, true);
      if (id === 1) onClose();
      return;
    }

    if (isDocumentType) {
      if (value?.statistic === 'Выбрать период') {
        setFileType(value?.documentType);
      } else {
        saveEmptyFile(value?.documentType);
        onClose();
      }
      return;
    }

    if (onClick) onClick();
    onClose();
  };

  const getColumnAlign = index =>
    singleItem || index === 1 ? 'center' : index === 0 ? 'flex-start' : 'flex-end';

  const getItemStyle = index => ({
    justifyContent: type === 'date' && index === 0 ? 'flex-start' : 'flex-end',
    fontSize: px(32),
    lineHeight: px(20),
    height: px(43),
    width: type === 'date' && index === 0 ? px(140.08) : undefined,
  });

  const getItemInnerStyle = (index, selected) => ({
    color: '#000000',
    fontSize: px(32),
    lineHeight: px(20),
    height: px(43),
    display: 'flex',
    alignItems: 'center',
    textAlign: type === 'date' && index === 0 ? 'left' : 'center',
    opacity: selected ? '1' : '0.2',
  });

  return (
    <Modal onClose={onClose} {...rest}>
      <div style={{ padding: `${px(35)} ${px(15)} ${px(49)} ${px(15)}` }}>
        <PickerComponent
          style={{ display: 'flex', justifyContent: 'space-between' }}
          itemHeight={numberPx(43)}
          height={numberPx(216)}
          value={value}
          onChange={v => setValue(v)}
        >
          {Object.keys(modifierData).map((name, index) => (
            <PickerComponent.Column
              key={name}
              name={name}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: getColumnAlign(index),
              }}
            >
              {modifierData[name].map(option => (
                <PickerComponent.Item key={option} value={option} style={getItemStyle(index)}>
                  {({ selected }) => <div style={getItemInnerStyle(index, selected)}>{option}</div>}
                </PickerComponent.Item>
              ))}
            </PickerComponent.Column>
          ))}
        </PickerComponent>

        {isDocumentType && (
          <div style={{ gap: px(10), marginTop: px(13) }} className="flex">
            {['TXT (1C)', 'EXCEL', 'PDF'].map(item => (
              <div
                key={item}
                aria-hidden
                style={{ height: px(40), fontSize: px(20), lineHeight: px(26) }}
                className={`flex border-[1px] border-solid ${
                  item === value?.documentType ? 'border-[#0A84FE]' : 'border-black'
                } w-full items-center justify-center border-opacity-30 font-normal`}
                onClick={() => changeDocumentType(item)}
              >
                {item}
              </div>
            ))}
          </div>
        )}

        {type === 'datePeriod' && (
          <div style={{ gap: px(10), marginTop: px(13) }} className="flex">
            {Array.from({ length: 2 }, (_, index) => {
              const date = index === id ? value : index === 0 ? period.start : period.end;
              return (
                <div
                  key={index}
                  aria-hidden
                  style={{ height: px(40), fontSize: px(20), lineHeight: px(26) }}
                  className={`flex border-[1px] border-solid ${
                    id === index ? 'border-[#0A84FE]' : 'border-black'
                  } w-full items-center justify-center border-opacity-30 font-normal`}
                  onClick={() => onClick(value)}
                >
                  {formatDate(date)}
                </div>
              );
            })}
          </div>
        )}

        {button && (
          <Button
            className="w-full border-[1px] border-solid border-[#dddddd]"
            marginTop={type === 'datePeriod' || isDocumentType ? 10 : 63}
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

export default Picker;
