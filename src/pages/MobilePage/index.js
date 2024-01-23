import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router';

import { Main } from '../../components';
import { Icon } from '../../components/Icon';
import { mobilePageLinks as mobile } from '../../constants/Component';
import { px } from '../../constants/Px';

export const MobilePage = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const navigeRoute = link => {
    navigate(`/${link}`);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <Main title="Мобильная версия" light>
      <div
        style={{
          paddingTop: `${px(22)}`,
        }}
      >
        {mobile?.map(item => (
          <div
            className="flex flex-row items-center   "
            style={{
              paddingBottom: item.paddingBottom,
            }}
            key={item.id}
            onClick={() => navigeRoute(item?.link)}
            onKeyDown={() => navigeRoute(item?.link)}
          >
            {item?.iconName && (
              <div
                style={{
                  width: `${px(58)}`,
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
              className="w-full font-normal"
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
