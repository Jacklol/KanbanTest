/* eslint-disable react/jsx-no-useless-fragment */
import React from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router';
import { Link } from 'react-router-dom';

import bannerPlaceholder from '../assets/images/banner-placeholder.png';
import cardImage from '../assets/images/cards/1.png';
import { px } from '../constants/Px';
import { TypesIcon } from '../types/TypesIcon';
import { Icon } from './Icon';

export const CardCompetition = ({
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
      : competitions
        ? navigate(`/competition/${id}`)
        : navigate(`/object/${id}`);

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
              src={`${competitions ? competitionImage : image}`}
              className={`card__image ${fullSize ? 'card__image--full' : ''}`}
              alt="card-pic"
            />
          ) : (
            <img src={bannerPlaceholder} alt="banner-placeholder" />
          )}
        </Link>
      ) : (
        <div
          {...props}
          className={`card ${outlined ? 'card--outlined' : ''} ${
            className || ''
          } home-events-card cursor-pointer`}
          onClick={() => handleClick(id)}
          aria-hidden
        >
          <div className="relative mx-auto">
            {/* ======TODO====== */}
            {blocked === 'ACTIVE' && competitions ? (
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
                src={`${competitions ? competitionImage : image}`}
                className={`card__image ${fullSize ? 'card__image--full' : ''}`}
                alt="card-pic"
              />
            ) : (
              <img src={bannerPlaceholder} alt="banner-placeholder" />
            )}
          </div>
          <div
            style={{
              padding: `${px(10)} ${px(8)} ${px(56)} ${px(9)}`,
              height: px(122),
              lineHeight: px(20),
              textAlign: 'center',
            }}
            className="text-center "
          >
            {title && (
              <p className="line-clamp-2 font-bold opacity-100">
                {title?.length > 18 ? `${title.slice(0, 16)}...` : title}
              </p>
            )}
          </div>
          <div
            style={{
              padding: `${px(14)} ${px(8)} ${px(8)} ${px(8)}`,
            }}
            className="h-full"
          >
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

export default CardCompetition;
