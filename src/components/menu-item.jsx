import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router';

import { Icon } from './Icon';

export const MenuItem = ({
  iconType,
  iconWidth,
  iconHeight,
  iconViewBox,
  title,
  link,
  activeId,
}) => {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  function navigateTo() {
    if (link === 'user-object') {
      navigate(`/user-object/${activeId}`);
    } else {
      navigate(link);
    }
  }

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const handleKeyDown = event => {
    if (event.key === 'Enter') {
      navigateTo();
    }
  };

  return (
    <div
      className={`flex-cols flex items-center justify-center rounded-[100%] bg-[white] 
      ${(iconType || title) && 'cursor-pointer'}`}
      onClick={navigateTo}
      onKeyDown={handleKeyDown}
    >
      <div>
        {iconType && (
          <Icon type={iconType} width={iconWidth} height={iconHeight} viewBox={iconViewBox} />
        )}
        {title && <p dangerouslySetInnerHTML={{ __html: title }} />}
      </div>
    </div>
  );
};

export default MenuItem;
