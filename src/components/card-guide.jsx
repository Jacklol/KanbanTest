/* eslint-disable react/jsx-no-useless-fragment */
import React from 'react';
import { useNavigate } from 'react-router';
import { Link } from 'react-router-dom';
import Truncate from 'react-truncate';

import { px } from '../constants/Px';
import { numberPx } from '../new-architecture/utils';
import { TypesIcon } from '../types/TypesIcon';
import { Icon } from './Icon';

export const CardGuide = ({
  className,
  image,
  item,
  fullSize,
  title,
  addressTitle,
  address,
  outlined,
  link,
  id,
  competitionImage,
  competitions,
  blocked,
  setShowPopup,
  ...props
}) => {
  const navigate = useNavigate();
  // TODO
  const handleClick = id =>
    blocked === 'BLOCKED'
      ? navigate('/holiday', {
          state: { blockMessage: item?.blockMessage || '', endDate: item?.blockEndsAt },
        })
      : navigate(`/guide/${id}`);

  return (
    <>
      {link ? (
        <Link
          target="_blank"
          to={link}
          {...props}
          className={`card ${outlined ? 'card--outlined' : ''} ${className || ''} home-events-card`}
        >
          {image || competitionImage ? (
            <img
              style={{ height: px(304), width: px(141) }}
              src={`${competitions ? competitionImage : image}`}
              /* className={`card__image ${fullSize ? 'card__image--full' : ''}`} */
              alt="card-pic"
            />
          ) : (
            <div style={{ height: px(304), width: px(141), backgroundColor: 'white' }} />
          )}
        </Link>
      ) : (
        <div
          {...props}
          style={{
            height: px(304),
            width: px(141),
            borderRadius: 0,
            position: 'relative',
            marginBottom: px(16),
          }}
          /* className={`card ${outlined ? 'card--outlined' : ''} ${
            className || ''
          } home-events-card cursor-pointer`} */
          onClick={() => handleClick(id)}
          aria-hidden
        >
          <div className="relative mx-auto">
            {/* ======TODO====== */}
            {blocked === 'ACTIVE' ? (
              <></>
            ) : (
              <Icon
                className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 transform"
                viewBox="0 0 68 68"
                width={px(68)}
                height={px(68)}
                type={TypesIcon.BIGLOCK}
              />
            )}
            {image || competitionImage ? (
              <img
                style={{ height: px(304), width: px(141) }}
                src={`${competitions ? competitionImage : image}`}
                className={`card__image ${fullSize ? 'card__image--full' : ''}`}
                alt="card-pic"
              />
            ) : (
              <div style={{ height: px(304), width: px(141), backgroundColor: 'white' }} />
            )}
          </div>
          <div
            style={{
              position: 'absolute',
              top: px(195),
              color: image || competitionImage ? 'white' : 'black',
              padding: `${px(3)} ${px(8)} ${px(8)} ${px(8)}`,
              height: px(102),
              lineHeight: px(20),
              textAlign: 'left',
            }}
            className="w-full text-left "
          >
            {title && (
              <p
                className="line-clamp-2 font-bold opacity-100"
                style={{ lineHeight: px(20), paddingBottom: px(6) }}
              >
                <span className="break-all">{title.split(' ')[0]} </span>
                <Truncate lines={1} width={numberPx(124)}>
                  {title.split(' ').slice(1).join(' ')}
                </Truncate>
              </p>
            )}
            <p
              style={{
                paddingBottom: px(2),
              }}
              className="card__address-title line-clamp-2"
            >
              {addressTitle?.length > 31 ? `${addressTitle.slice(0, 31)}...` : addressTitle}
            </p>

            <p className="card__address line-clamp-1">
              {address?.length > 35 ? `${address.slice(0, 35)}...` : address}
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default CardGuide;
