import React, { useContext, useEffect, useState } from 'react';
import Picker from 'react-mobile-picker';
import { numberPx, px } from '../constants/Px';
import Button from './button';
import DraggableModal from './draggable-modal';
import { getData } from '../constants/Component';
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
}) => {
  const { dragControls } = useContext(StateContext);
  let modifierData = isDate ? getData(pickerValue) : data;
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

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
        {buttonTitle && (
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
      </div>
    </DraggableModal>
  );
};

export default DatePicker;
