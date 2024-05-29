import { isObject } from 'lodash';
import React, { useContext } from 'react';

import { Icon } from '../../../../components/Icon';
import { TypesIcon } from '../../../../types/TypesIcon';
import { px } from '../../../utils';
import { bookingContext } from '../../context';

export const Header = () => {
  const { data } = useContext(bookingContext);

  let urlLogoImageFound;

  if (data.object?.object?.value?.data?.EventAttachment) {
    const objectIconsArray = data.object?.object?.value?.data?.EventAttachment;
    urlLogoImageFound = objectIconsArray.find(item => item.type === 'LOGO').imageUrl;
  }

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
      }}
    >
      <div
        style={{
          width: px(45),
          height: px(45),
          borderColor: '#707070',
          borderRadius: '25%',
          borderWidth: px(1),
          overflow: 'hidden',
        }}
      >
        {urlLogoImageFound === undefined ? (
          <div style={{ objectFit: 'cover', width: px(45), height: px(45) }} />
        ) : (
          <img
            src={`${import.meta.env.VITE_REACT_APP_STATIC_URL}${urlLogoImageFound}`}
            alt="object-alt"
            style={{ objectFit: 'cover', width: px(45), height: px(45) }}
          />
        )}
      </div>

      <div>
        <h4
          style={{
            fontSize: px(17),
          }}
        >
          Бронирование
        </h4>
      </div>
      <Icon
        type={TypesIcon.CROSS}
        width={px(17)}
        height={px(17)}
        viewBox="0 0 17 17"
        color="black"
        fill="black"
      />
    </div>
  );
};
export default Header;
