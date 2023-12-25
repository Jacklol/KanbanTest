import React, { useEffect } from 'react';
import { Icon } from './Icon';
import { useLocation, useNavigate } from 'react-router';

export const MenuItem = ({ iconType, iconWidth, iconHeight, iconViewBox, title, link }) => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  function navigateTo() {
    navigate(link);
  }

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return (
    <>
      <div
        className={` flex flex-cols justify-center items-center bg-[white] rounded-[100%]
      ${(iconType || title) && ' cursor-pointer'}`}
        onClick={navigateTo}
      >
        <div>
          {iconType && (
            <Icon type={iconType} width={iconWidth} height={iconHeight} viewBox={iconViewBox} />
          )}
          {title && <p dangerouslySetInnerHTML={{ __html: title }} />}
        </div>
      </div>
    </>
  );
};

export default MenuItem;
