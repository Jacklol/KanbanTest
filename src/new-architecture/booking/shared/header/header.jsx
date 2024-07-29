import React, { useMemo } from 'react';
import { useNavigate } from 'react-router';

import { TypesIcon } from '../../../../types/TypesIcon';
import { Icon } from '../../../shared';
import { px } from '../../../utils';
import { useBooking } from '../../hooks';

export const Header = ({
  backHandler,
  showLeftBackButton = false,
  showHeaderTitle = false,
  headerTitleText = false,
  showCrossButton = true,
  rightChildElement = false,
  leftChildElement = false,
  showLeftIconElement = true,
  topMargin = 10,
  topPadding = 0,
  borderBottomWidth = '0.2px',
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
      className="flex flex-row content-center items-center justify-between"
      style={{
        maxHeight: px(60),
        width: '100%',
        paddingTop: px(topPadding),
        marginTop: px(topMargin),
        paddingRight: px(28),
        paddingBottom: px(5),
        paddingLeft: px(15),
        borderBottomWidth,
        borderColor: '#707070',
        // backgroundColor: 'red',
        backgroundColor: 'white',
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
      ) : showLeftIconElement ? (
        leftChildElement ? (
          <button
            type="button"
            style={{
              width: px(45),
              height: px(45),
            }}
          >
            {leftChildElement}
          </button>
        ) : (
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
            {logoUrl ? (
              <img
                src={`${import.meta.env.VITE_REACT_APP_STATIC_URL}${logoUrl}`}
                alt="object-alt"
                style={{ objectFit: 'cover', width: px(45), height: px(45) }}
              />
            ) : (
              <div style={{ objectFit: 'cover', width: px(45), height: px(45) }} />
            )}
          </button>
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
          marginTop: px(18),
        }}
      >
        {showHeaderTitle ? (
          <h4
            style={{
              fontSize: px(17),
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
          <Icon
            type={TypesIcon.CROSS}
            width={px(17)}
            height={px(17)}
            viewBox="0 0 17 17"
            color="black"
            fill="black"
          />
        </button>
      ) : rightChildElement ? (
        { ...rightChildElement }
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
