import { useState } from 'react';
import { Main } from '../../components';
import CustomAlert from '../../components/CustomAlert';
import { px } from '../../constants/Px';

export const History = () => {
  const [showAlert, setShowAlert] = useState(false);

  const handleOpen = () => {
    setShowAlert(true);
  };

  const handleClose = () => {
    setShowAlert(!showAlert);
  };
  return (
    <Main title='История посещений'>
      <p
        style={{
          fontSize: px(15),
          lineHeight: px(20),
          marginBottom: px(10),
        }}
        className='font-normal'
      >
        Заметили, что кто-то посещает систему без Вашего согласия? Измените код доступа в настройках
        личного кабинета
      </p>
      <div
        style={{
          marginTop: px(27),
        }}
      >
        <p
          style={{
            fontSize: px(20),
            lineHeight: px(26),
          }}
        >
          Мобильная версия
        </p>
        <div className='flex flex-row'>
          <p
            style={{
              fontSize: px(15),
              lineHeight: px(20),           
            }}
            className='font-normal'
          >
           {' 09.06.2021 17:16 | ID: 7579086'}
          </p>          
        </div>
      </div>
      <div
        style={{
          marginTop: px(27),
        }}
      >
        <p
          style={{
            fontSize: px(20),
            lineHeight: px(26),
          }}
        >
          Мобильная версия
        </p>
        <div className='flex flex-row'>
          <p
            style={{
              fontSize: px(15),
              lineHeight: px(20),           
            }}
            className='font-normal'
          >
           {' 09.06.2021 17:16 | ID: 757944'}
          </p>          
        </div>
      </div>
    </Main>
  );
};
