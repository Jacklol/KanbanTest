import { useState } from 'react';
import { Main } from '../../components';
import { px } from '../../constants/Px';
import { Icon } from '../../components/Icon';

const arrayLinks = [
  {
    id: 1,
    title: 'Настройка СМС и    push-уведомлений     от сервиса',
    subTitle: '',
    iconType: 'KEY',
    width: px(28.492),
    height: px(28.492),
    viewBox: '0 0 28.492 28.492',
    navigatePatch: '/sms',
  },
    {
    id: 2,
    title: 'Бронирования',
    subTitle: 'После события',
    iconType: 'GAMES',
    width: px(24.128),
    height: px(26.848),
    viewBox: '0 0 24.128 26.848',
    navigatePatch: '/sms',
  },
  {
    id: 3,
    title: 'Статистика',
    subTitle: 'Еженедельно',
    iconType: 'STATS',
    width: px(24.324),
    height: px(26.848),
    viewBox: '0 0 24.324 26.848',
    navigatePatch: '/sms',
  },
  {
    id: 4,
    title: 'Предложения',
    subTitle: 'Еженедельно',
    iconType: 'HOME',
    width: px(26.596),
    height: px(29.892),
    viewBox: '0 0 26.596 29.892',
    navigatePatch: '/sms',
  },
];
// games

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
      <div>
        {arrayLinks.map((item) => (
          <div key={item.id}   className='w-full h-full flex  items-center'>
            <div
              style={{
                width: px(48),              
              
              }}
            >
             
                <Icon
                f
                  type={item?.iconType}
                  viewBox={item?.viewBox}
                  width={item?.width}
                  height={item?.height}
                />
          
            </div>
            <div     style={{
                width: px(181),
              }} className='flex flex-col '>
              {item.title && (
                <p
                  style={{
                    fontSize: px(20),
                    lineHeight: px(26),
                  }}
                >
                  {item.title}
                </p>
              )}
              {item.subTitle && (
                <p
                  style={{
                    fontSize: px(15),
                    lineHeight: px(20),
                  }}
                >
                  {item.subTitle}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </Main>
  );
};
