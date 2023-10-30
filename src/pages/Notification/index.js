import { useState } from 'react';
import { Main } from '../../components';
import { px } from '../../constants/Px';

const arrayLinks = [
  {
    id: 1,
    title: 'Настройка СМС и    push-уведомлений     от сервиса    ',
    iconType: 'KEY',
    width: px(28.492),
    height: px(28.492),
    viewBox: '0 0 28.492 28.492',
    navigatePatch: '/sms',
  },
  {
    id: 2,
    title: 'Изменить код доступа',
    iconType: 'CHANGEKEY',
    width: px(31.658),
    height: px(29.215),
    viewBox: '0 0 31.658 29.215',
    navigatePatch: '/sms',
  },
  {
    id: 3,
    title: 'Удалить код доступа',
    iconType: 'BIGBASKET',
    width: px(20.761),
    height: px(27.868),
    viewBox: '0 0 20.761 27.868',
    navigatePatch: '/sms',
  },
  {
    id: 4,
    title: 'История авторизаций',
    iconType: 'CLOCK',
    width: px(29.504),
    height: px(25.816),
    viewBox: '0 0 29.504 25.816',
    navigatePatch: '/sms',
  },
];

export const Notification = () => {
  const [showAlert, setShowAlert] = useState(false);

  return (
    <Main title='Уведомления'>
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
