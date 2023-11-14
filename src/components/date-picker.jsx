import React from 'react';
import Picker from 'react-mobile-picker';
import DraggableModal from './draggable-modal';
import { px } from '../constants/Px';

export const DatePicker = ({
  show,
  setShow,
  pickerValue,
  setPickerValue,
  data,
  title,
  buttonTitle,
}) => {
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
            paddingBottom: px(12),
          }}
          className='font-light text-center'
        >
          Календарь
        </p>
      )}

      <div
        style={{
          padding: `${px(35)} ${px(15)} ${px(49)} ${px(15)}`,
        }}
      >
        <Picker
          style={{
            height: px(215),
            display: 'flex',
            justifyContent: 'space-between',
          }}
          itemHeight={43}
          value={pickerValue}
          onChange={setPickerValue}
        >
          {Object.keys(data).map((name, index) => {
            return (
              <Picker.Column
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: index === 0 ? 'start' : index === 2 ? 'end' : 'center',
                }}
                key={name}
                name={name}
              >
                {data[name].map((option) => (
                  <Picker.Item
                    key={option}
                    value={option}
                    style={{
                      fontSize: px(32),
                      lineHeight: px(20),
                      height: px(43),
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
        {buttonTitle && (
          <button
            className='w-full font-normal  bg-[#0A84FE] flex items-center justify-center cursor-pointer text-[#ffff]'
            style={{
              marginTop: px(69),
              fontSize: px(20),
              lineHeight: px(26),
              height: px(60),
            }}
            onClick={() => {
              setShow(false);
            }}
          >
            {buttonTitle}
          </button>
        )}
      </div>
    </DraggableModal>
  );
};

export default DatePicker;
