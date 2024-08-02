/* eslint-disable jsx-a11y/media-has-caption */
/* eslint-disable sonarjs/no-duplicate-string */
/* eslint-disable consistent-return */
/* eslint-disable sonarjs/no-nested-template-literals */
/* eslint-disable import/no-unresolved */
import React, { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate, useParams } from 'react-router-dom';

import { getCompetitionCabinet } from '../../../actions/competition/thunks';
import { addFavourites, deleteFavourites, getFavourites } from '../../../actions/favourites';
import { Banner } from '../../../components';
import { px } from '../../../constants/Px';
import { authSelector } from '../../../selectors/auth';
import { favouritesSelector } from '../../../selectors/favourites';
import { TypesIcon } from '../../../types/TypesIcon';
import { CircleButton, Icon } from '../../shared';
import { useCompetition } from '../hooks';

export const PreviewPage = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { id } = useParams();

  const [showAdPopup, setShowAdPopup] = useState(false);
  const [isLocked, setIsLocked] = useState(false);

  const auth = useSelector(authSelector);
  const favouritesCards = useSelector(favouritesSelector);
  const dispatch = useDispatch();

  const {
    data: { cabinet },
  } = useCompetition();

  const toggleLockClass = () => {
    setIsLocked(!isLocked);
  };

  const handleFavourites = () => {
    if (auth) {
      if (favouritesCards?.some(item => item?.competitionId === cabinet?.id))
        dispatch(
          deleteFavourites({
            id: favouritesCards.find(item => item.competitionId === cabinet?.id)?.id,
          }),
        );
      else dispatch(addFavourites({ ...cabinet, competitionCabinetId: cabinet?.id }));
    } else {
      navigate('/login');
    }
  };

  useEffect(() => {
    if (window.location.hash === '#ad') {
      toggleLockClass();
      setShowAdPopup(true);
    }
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    dispatch(getFavourites());
  }, []);

  useEffect(() => {
    dispatch(getCompetitionCabinet({ id }));
  }, [id]);

  if (cabinet && cabinet?.status === 'BLOCKED')
    navigate('/holiday', {
      state: { blockMessage: cabinet?.blockMessage || '', endDate: cabinet?.blockEndsAt },
    });

  const isAvaliable = useMemo(
    () =>
      cabinet?.subscriptions &&
      cabinet?.subscriptions?.some(sub => new Date(sub.endDate) > new Date()),
    [],
  );

  const openPage = () => {
    if (isAvaliable) navigate(`/competition/${id}`);
  };

  if (cabinet && cabinet?.status === 'ACTIVE')
    return (
      <div className="global-container">
        <div
          style={{ top: px(19), right: px(28) }}
          className="absolute z-[70]"
          aria-hidden
          onClick={() => navigate(-1)}
          onKeyDown={() => navigate(-1)}
        >
          <Icon type={TypesIcon.CROSS} width={px(17)} height={px(17)} viewBox="0 0 17 17" />
        </div>
        <main>
          <div className="relative" style={{ marginTop: px(60) }}>
            <Banner />
            <div
              className="overflow-hidden bg-white shadow-[0_4px_3px_0px_rgba(0,0,0,0.16)]"
              style={{
                marginTop: px(36),
                marginRight: 'auto',
                marginLeft: 'auto',
                height: px(130),
                width: px(130),
                borderRadius: px(15),
                border: `1px solid rgba(0, 0, 0, 0.16)`,
              }}
            >
              {cabinet && cabinet?.attachments?.find(image => image.type === 'LOGO') && (
                <img
                  src={`${import.meta.env.VITE_REACT_APP_STATIC_URL}${
                    cabinet?.attachments?.find(image => image.type === 'LOGO')?.url
                  }`}
                  alt="logo"
                  className="w-full"
                />
              )}
            </div>
          </div>
          <div style={{ marginBottom: px(10) }}>
            <p
              style={{
                fontSize: px(20),
                lineHeight: px(26),
                paddingLeft: px(15),
                paddingRight: px(15),
              }}
              className="... overflow-hidden text-ellipsis whitespace-nowrap text-center font-normal"
            >
              {cabinet?.name || ''}
            </p>
            {cabinet?.contacts?.country && (
              <p
                className="... overflow-hidden text-ellipsis whitespace-nowrap text-center"
                style={{
                  fontSize: px(15),
                  lineHeight: px(20),
                  paddingLeft: px(15),
                  paddingRight: px(15),
                  textAlign: 'center',
                }}
              >
                <span>{cabinet?.contacts?.country || ''}</span>
                {cabinet?.contacts?.country && cabinet?.contacts?.district && <span> / </span>}
                <span>{cabinet?.contacts?.district || ''}</span>
              </p>
            )}
          </div>

          <div
            className="flex items-center justify-center"
            style={{ gap: px(10), marginBottom: px(20) }}
          >
            <button
              type="button"
              className="flex cursor-pointer items-center overflow-hidden border-[1px] border-[#0A84FE] bg-white font-normal text-[#0A84FE]"
              style={{
                height: px(50),
                fontSize: px(20),
                borderRadius: px(100),
                opacity: isAvaliable ? 1 : 0.5,
              }}
              onClick={openPage}
            >
              <span
                className="flex h-full items-center bg-[#0A84FE]"
                style={{ paddingRight: px(9), paddingLeft: px(13) }}
              >
                <Icon
                  type={TypesIcon.CHAIR}
                  width={px(24.1)}
                  height={px(26.8)}
                  viewBox="0 0 24.1 26.8"
                />
              </span>
              <span style={{ paddingRight: px(5), paddingLeft: px(10) }}>Участвовать</span>
            </button>
            <div>
              <CircleButton
                onClick={handleFavourites}
                icon={{
                  type: TypesIcon.STAR,
                  viewBox: '0 0 27.5 26.233',
                  width: px(27.5),
                  height: px(26.233),
                  fill: favouritesCards?.some(item => item?.competitionId === cabinet?.id)
                    ? 'white'
                    : '#0a84fe',
                }}
                className={`${
                  favouritesCards?.some(item => item?.competitionId === cabinet?.id)
                    ? '!bg-[#39CA1C]'
                    : ''
                }`}
              />
            </div>
          </div>
        </main>
      </div>
    );
};

export default PreviewPage;
