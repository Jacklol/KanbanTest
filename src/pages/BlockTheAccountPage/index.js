import { useState } from 'react';
import Picker from 'react-mobile-picker';
import { Main } from '../../components';
import Checkbox from '../../components/checkbox';
import DraggableModal from '../../components/draggable-modal';
import StyledInput from '../../components/styled-input';
import Switch from '../../components/switch';
import { selectionsDate, blockTheAccountPageTimeData as timeData } from '../../constants/Component';
import { numberPx, px } from '../../constants/Px';

export const BlockTheAccountPage = () => {
  const [value, setValue] = useState();
  const [show, setShow] = useState(true);
  const [toggle, setToggle] = useState(false);

  const [pickerValue, setPickerValue] = useState({
    day: '1',
    month: 'Январь',
    year: '2023',
  });

  const changeHandler = (e) => {
    setValue(e.target.value);
  };

  const openDate = () => {
    setShow(true);
  };

  console.log('parseInt(px(43))', parseInt(px(43)));
  console.log('parseInt(px(43))', numberPx(43));
  return (
    <Main title='Заблокировать кабинет' light lineHeight={32}>
      <DraggableModal
        show={show}
        onClose={() => {
          setShow(false);
        }}
      >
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
        <div>
          <Picker
            style={{
              height: px(215),
            }}
          
            value={pickerValue}
            onChange={setPickerValue}
          >
            {Object.keys(selectionsDate).map((name) => (
              <Picker.Column key={name} name={name}>
                {selectionsDate[name].map((option) => (
                  <Picker.Item
                    key={option}
                    value={option}
                    style={{
                      fontSize: px(32),
                      lineHeight: px(20),
                      height: px(43),
                    }}
                  >
                    {option}
                  </Picker.Item>
                ))}
              </Picker.Column>
            ))}
          </Picker>
        </div>
      </DraggableModal>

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
          opacityBlockAccountPage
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
        <Checkbox />
        <div
          style={{
            paddingLeft: px(36),
          }}
        >
          <Switch toggle={toggle} setToggle={setToggle} />
        </div>
      </div>
      <div
        onclick={openDate}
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
        {timeData.map((item) => (
          <>
            <div
              className='flex flex-row'
              style={{
                gap: px(10),
              }}
            >
              <div>
                <p
                  className='font-normal'
                  style={{
                    fontSize: px(20),
                    lineHeight: px(26),
                  }}
                >
                  {item.time}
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
                >
                  {item.data}
                </p>
                <hr
                  className='text-black opacity-30'
                  style={{
                    marginTop: px(5),
                  }}
                />
              </div>
            </div>
          </>
        ))}
      </div>
    </Main>
  );
};
