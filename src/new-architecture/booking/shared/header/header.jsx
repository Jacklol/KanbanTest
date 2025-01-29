import { COLORS } from '@colors';
import { TypesIcon } from '@types/TypesIcon';
import { px } from '@utils';
import React, { useMemo } from 'react';
import { useNavigate } from 'react-router';

import { Icon } from '@/new-architecture/shared';

import { useBooking } from '../../hooks';

export const Header = ({
  backHandler,
  showLeftBackButton = false,
  showHeaderTitle = false,
  headerTitleText = false,
  showCrossButton = true,
  rightChildElement = false,
  leftChildElement = false,
  onClickLeftChildElement,
  showLeftIconElement = true,
  topMargin = 10,
  topPadding = 0,
  paddingBottom = 5,
  className = '',
  style,
}) => {
  const navigate = useNavigate();
  const {
    data: { object },
  } = useBooking();

  const logoUrl = useMemo(
    () => object?.EventAttachment?.find(item => item.type === 'LOGO')?.imageUrl,
    [object],
  );

  return (
    <div
      className={`flex flex-row content-center items-center justify-between ${className}`}
      style={{
        maxHeight: px(66),
        width: '100%',
        paddingTop: px(topPadding),
        marginTop: px(topMargin),
        paddingRight: px(28),
        paddingBottom: px(paddingBottom),
        paddingLeft: px(15),
        borderColor: COLORS.veryDarkGray,
        backgroundColor: COLORS.white,
        ...style,
      }}
    >
      {showLeftBackButton ? (
        <button
          type="button"
          onClick={() => {
            if (backHandler) {
              backHandler();
              return;
            }
            navigate(-1);
          }}
          style={{
            width: px(45),
            height: px(45),
            display: 'flex',
            justifyContent: 'left',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              marginTop: px(-12),
            }}
          >
            <Icon
              type={TypesIcon.COLORBACK}
              width={px(15)}
              height={px(22)}
              viewBox="0 0 16 16"
              color="#0A84FE"
              fill="#0A84FE"
            />
          </div>
        </button>
      ) : showLeftIconElement ? (
        leftChildElement ? (
          <button
            type="button"
            style={{
              width: px(45),
              height: px(45),
            }}
            onClick={onClickLeftChildElement}
          >
            {leftChildElement}
          </button>
        ) : logoUrl ? (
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
            <img
              src={`${import.meta.env.VITE_REACT_APP_STATIC_URL}${logoUrl}`}
              alt="object-alt"
              style={{ objectFit: 'cover', width: px(45), height: px(45) }}
            />
          </button>
        ) : (
          <div
            type="button"
            style={{
              width: px(45),
              height: px(45),
            }}
          />
        )
      ) : (
        <div
          type="button"
          style={{
            width: px(45),
            height: px(45),
          }}
        />
      )}
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          marginTop: px(7),
          marginLeft: px(-13),
        }}
      >
        {showHeaderTitle ? (
          <h4
            style={{
              fontSize: px(20),
              lineHeight: px(26),
            }}
          >
            {headerTitleText || 'Бронирование'}
          </h4>
        ) : (
          <span />
        )}
      </div>
      {showCrossButton ? (
        <button
          type="button"
          onClick={() => {
            if (backHandler) {
              backHandler();
              return;
            }
            navigate(-1);
          }}
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            width: px(17),
            height: px(17),
          }}
        >
          <div
            style={{
              marginTop: px(-7),
            }}
          >
            <Icon type={TypesIcon.CROSS} width={px(17)} height={px(17)} viewBox="0 0 17 17" />
          </div>
        </button>
      ) : rightChildElement ? (
        <div
          style={{
            marginLeft: px(-11),
            marginRight: px(-12),
          }}
        >
          {rightChildElement}
        </div>
      ) : (
        <div
          style={{
            width: px(17),
            height: px(17),
          }}
        />
      )}
    </div>
  );
};
export default Header;
