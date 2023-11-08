import React from 'react';
import { useNavigate } from 'react-router';
import { Main } from '../../components';
import { Icon } from '../../components/Icon';
import { px } from '../../constants/Px';
import {mobilePageLinks as mobile} from '../../constants/Component'

export const MobilePage = () => {
  const navigate = useNavigate();


  const navigeRoute = (link) => {
    navigate(`/${link}`);
  };

  return (
    <Main>
      <p
        className='font-light'
        style={{
          fontSize: `${px(32)}`,
          lineHeight: `${px(43)}`,
        }}
      >
        Мобильная версия
      </p>
      <div
        style={{
          paddingTop: `${px(22)}`,
          paddingBottom: px(35),
        }}
      >
        {mobile?.map((item) => (
          <div
            className='flex flex-row items-center   '
            style={{
              paddingBottom: item.paddingBottom,
            }}
            key={item.id}
            onClick={item.id == 1 ? () => navigeRoute(item?.link) : null}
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
              className='font-normal w-full'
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
