import React from 'react';
import { useNavigate } from 'react-router';

import { TypesIcon } from '../../../../types/TypesIcon';
import { Icon } from '../../../shared';
import { px } from '../../../utils';

export const Header = ({
  urlLogoImage,
  objectId,
  isUserOwnerObject = false,
  showHeaderTitle = false,
}) => {
  const navigate = useNavigate();

  const getLeftButtonTempalte = () => (
    <button
      type="button"
      className="shadow-md"
      style={{
        width: px(45),
        height: px(45),
        borderRadius: px(15),
        overflow: 'hidden',
      }}
    >
      {urlLogoImage ? (
        <img
          src={`${import.meta.env.VITE_REACT_APP_STATIC_URL}${urlLogoImage}`}
          alt="object-alt"
          style={{ objectFit: 'cover', width: px(45), height: px(45) }}
        />
      ) : (
        <div style={{ objectFit: 'cover', width: px(45), height: px(45) }} />
      )}
    </button>
  );

  const getLeftButtonTempalteOwner = () => (
    <button
      type="button"
      onClick={() => {
        navigate(`/object/${objectId}`);
      }}
      style={{
        width: px(12),
        height: px(20),
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <Icon
        type={TypesIcon.COLORBACK}
        width={px(12)}
        height={px(20)}
        viewBox="0 0 17 17"
        color="#0A84FE"
        fill="#0A84FE"
      />
    </button>
  );

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignContent: 'center',
        alignItems: 'center',
        maxHeight: px(60),
        width: '100%',
        paddingTop: px(10),
        paddingRight: px(28),
        paddingBottom: px(5),
        paddingLeft: px(15),
      }}
    >
      {isUserOwnerObject ? getLeftButtonTempalteOwner() : getLeftButtonTempalte()}
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          marginTop: px(18),
        }}
      >
        {showHeaderTitle ? (
          <h4
            style={{
              fontSize: px(17),
            }}
          >
            Бронирование
          </h4>
        ) : (
          <span />
        )}
      </div>
      <button
        type="button"
        onClick={() => {
          navigate(`/object/${objectId}`);
        }}
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          width: px(17),
          height: px(17),
        }}
      >
        <Icon
          type={TypesIcon.CROSS}
          width={px(17)}
          height={px(17)}
          viewBox="0 0 17 17"
          color="black"
          fill="black"
        />
      </button>
    </div>
  );
};
export default Header;
