import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DatePicker, Main } from '../../components';
import Checkbox from '../../components/checkbox';
import StyledInput from '../../components/styled-input';
import Switch from '../../components/switch';
import { selectionsDate, blockTheAccountPageTimeData as timeData, timeDate } from '../../constants/Component';
import { px } from '../../constants/Px';

export const BlockTheAccountPage = () => {
  const navigate = useNavigate();
  const date = new Date();
  const hour = date?.getHours();
  const minutes = date?.getMinutes();
  const currentYear = date.getFullYear();
  const currentMonth = date.getMonth(); // Месяцы начинаются с 0, поэтому добавляем 1
  const currentDay = date.getDate();
  const [value, setValue] = useState();
  const [show, setShow] = useState(false);
  const [isChecked, setIsChecked] = useState(true);
  const [toggle, setToggle] = useState(false);
  const [id, setId] = useState(null);
  console.log('id', id);


  const [time, setTime] = useState({
    hour: hour || '1',
    minute: minutes || '1',
  });
  const [startDate, setStartDate] = useState({
    day: currentDay || '1',
    month:   selectionsDate?.month[currentMonth] || 'Январь',
    year: currentYear || '2023',
  });
  console.log('startDate', startDate)
  const [endTime, setEndTime] = useState({
    hour: hour || '1',
    minute: minutes || '1',
  });
  const [endDate, setEndDate] = useState({
    day: currentDay || '1',
    month: 'Январь',
    year: currentYear || '2023',
  });


  const changeHandler = (e) => {
    setValue(e.target.value);
  };

  const openPicker = (value) => {
    setId(value);
    setShow(true);
  };

  const patch = (value) => {
    navigate(`/${value}`);
  };

  return (
    <Main title='Заблокировать кабинет' light lineHeight={32}>
      <DatePicker
        title='Календарь'
        setShow={setShow}
        show={show}
        data={id ===2|| id ===4 ? selectionsDate: timeDate}
        setPickerValue={
          id === 1 ? setTime : id === 2 ? setStartDate : id === 3 ? setEndTime : id === 4 ? setEndDate : ()=>{}
        }
        pickerValue={id === 1 ? time : id === 2 ? startDate : id === 3 ? endTime :  id === 4 ? endDate: ''}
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
        <Checkbox onChange={(e) => setIsChecked(e.target.checked)} checked={isChecked} />
        <div
          style={{
            paddingLeft: px(36),
          }}
        >
          <Switch toggle={toggle} setToggle={setToggle} />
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
                      onClick={() => {
                        openPicker(index === 0 ? 1 : 3);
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
                      onClick={() => {
                        openPicker(index === 0 ? 2 : 4);
                      }}
                    >
                       {`${startDate?.day}.${ selectionsDate?.month?.indexOf(startDate?.month)}.${ String(startDate?.year).slice(2,4) }`}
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

          {/*        <CustomAlert
          onClickButtonSubmit={()=>{}}
          single
          title={
           'Временно заблокировать кабинет?'
          }
          buttonRightText={'Ок'}
        /> */}
        </>
      )}
    </Main>
  );
};
