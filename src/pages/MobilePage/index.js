import React from 'react';
import { useNavigate } from 'react-router';
import { Main } from '../../components';
import { Icon } from '../../components/Icon';
import { px } from '../../constants/Px';

export const MobilePage = () => {
  const navigate = useNavigate();

  const  mobile = [
    {
      id: 1,
      name: 'Политика      конфиденциальности',
      iconName: 'PERSONALINFO',
      width: 22.47,
      height: 25.56,
      viewBox: '0 0 22.466 25.561',
      link: 'settings-profile',
    },
    {
      id: 2,
      name: 'Сбор статистики',
      iconName: 'SECURITY',
      width: 26.13,
      height: 30.07,
      viewBox: '0 0 26.128 30.074',
      link: 'verify-face-id',
    },
    {
      id: 3,
      name: 'Кэширование данных',
      iconName: 'NOTIFICATION',
      width: 22.97,
      height: 27.56,
      viewBox: '0 0 22.968 27.562',
      link: 'notification',
    },
    {
      id: 4,
      name: 'О приложении',
      iconName: 'CONTROL',
      width: 28.47,
      height: 28.47,
      viewBox: '0 0 28.474 28.474',
      link: 'settings-profile',
    },
   
  ];

  const navigeRoute = (link) => {
    navigate(`/${link}`);
  };

  return (
    <Main title={`Мобильная версия`}>
       <div
          style={{
            paddingTop: `${px(10)}`,
            paddingLeft: `${px(17)}`,
            paddingRight: `${px(13)}`,
            paddingBottom: px(35),
          }}
        >
          {mobile?.map((item) => (
            <div
              className='flex flex-row items-center'
              style={{
                paddingTop: `${px(19)}`,
                paddingBottom: `${px(25)}`,
              }}
              key={item.id}
              onClick={() => navigeRoute(item?.link)}
            >
              {item?.iconName && (
                <div
                  style={{
                    width: `${px(48)}`,
                  }}
                >
                  <Icon
                    width={px(item.width)}
                    height={px(item.height)}
                    viewBox={item.viewBox}
                    type={item.iconName}
                  />
                </div>
              )}
              <p
                className='font-normal'
                style={{
                  fontSize: `${px(20)}`,
                  lineHeight: `${px(26)}`,
                }}
              >
           
                {item.name}
              </p>
            </div>
          ))}
        </div>
    </Main>
  );
};
