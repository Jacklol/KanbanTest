import { useState } from 'react';
import { Main } from '../../components';
import { px } from '../../constants/Px';
import { Icon } from '../../components/Icon';
import ItemWithIcon from '../../components/item-with-icon';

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

export const Notification = () => {
  const [showAlert, setShowAlert] = useState(false);

  return (
    <Main title='Уведомления'>
      <div
        style={{
          marginTop: px(9),
        }}
        key={arrayLinks[0].id}
        className='flex  items-center'
      >
        <div
          style={{
            width: px(48),
          }}
        >
          <Icon
            type={arrayLinks[0]?.iconType}
            viewBox={arrayLinks[0]?.viewBox}
            width={arrayLinks[0]?.width}
            height={arrayLinks[0]?.height}
          />
        </div>
        <div
          style={{
            width: px(181),
          }}
          className='flex flex-col'
        >
          <p
            style={{
              fontSize: px(20),
              lineHeight: px(26),
            }}
          >
            {arrayLinks[0].title}
          </p>

          <p
            style={{
              fontSize: px(15),
              lineHeight: px(20),
            }}
          >
            {arrayLinks[0].subTitle}
          </p>
        </div>
      </div>
      <ItemWithIcon title='Рассылка копий'/>
      <p
        style={{
          fontSize: px(32),
          lineHeight: px(32),
          paddingTop: px(20),
          paddingBottom: px(25),
        }}
        className='line-clamp-2 text-[#000000]  font-light'
      >
        Рассылка копий
      </p>
      <div
        style={{
          gap: px(24),
        }}
        className='flex flex-col'
      >
        {arrayLinks.map((item) => (
          <div key={item.id} className='flex  items-center'>
            <div
              style={{
                width: px(48),
              }}
            >
              <Icon
                type={item?.iconType}
                viewBox={item?.viewBox}
                width={item?.width}
                height={item?.height}
              />
            </div>
            <div
              style={{
                width: px(181),
              }}
              className='flex flex-col'
            >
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
      <p
        style={{
          fontSize: px(32),
          lineHeight: px(32),
          paddingTop: px(20),
          paddingBottom: px(25),
        }}
        className='line-clamp-2 text-[#000000]  font-light'
      >
        Выписки
      </p>
    </Main>
  );
};
