import { disableBodyScroll, enableBodyScroll } from 'body-scroll-lock';
import React, { useContext, useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';

import { addActiveObjectId } from '../../actions/auth';
import { getEvent } from '../../actions/event';
import ad2Image from '../../assets/images/ad-2.png';
import { Footer, Header, ScrollUpToTopArrow, StyledAvatar } from '../../components';
import { Banner } from '../../components/banner';
import { DraggableModal } from '../../components/draggable-modal';
import { Icon } from '../../components/Icon';
import { StateContext } from '../../components/state-provider';
import { userObjectData } from '../../constants/Component/user-object';
import { addLeadingZeros } from '../../constants/Function';
import { px } from '../../constants/Px';
import { authActiveIdSelector } from '../../selectors/auth';
import { eventSelector } from '../../selectors/event';

export const UserObjectPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { id } = useParams();
  const prevScrollTop = useRef(0);
  const event = useSelector(eventSelector);
  const eventActiveId = useSelector(authActiveIdSelector);
  console.log(eventActiveId);
  const [scrollActiveBottom, setScrollActiveBottom] = useState(false);
  const { showSearch, setShowSearch, show, handleClose, handleShow } = useContext(StateContext);

  // eslint-disable-next-line unicorn/consistent-function-scoping
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const navigeRoute = link => {
    if (link === 'user-object') {
      navigate(`/user-object/${id}`);
    } else if (link === 'object-description') {
      navigate(`/object-description/${id}`);
    } else {
      navigate(`/${link}`, {
        state: { prevPath: pathname },
      });
    }
  };

  const zeroId = addLeadingZeros(id);

  useEffect(() => {
    const handleScroll = () => {
      const { scrollTop, scrollHeight } = document.documentElement;

      prevScrollTop.current = scrollTop;

      const scrollableHeight = scrollHeight - window.innerHeight;
      setScrollActiveBottom(window.scrollY >= scrollableHeight - 800);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    if (show || showSearch) {
      disableBodyScroll(document.querySelector('body'));
    } else {
      enableBodyScroll(document.querySelector('body'));
    }
  }, [show, showSearch]);

  useEffect(() => {
    dispatch(getEvent({ id }));
  }, [id]);

  useEffect(() => {
    dispatch(addActiveObjectId({ id }));
  }, [id]);
  console.log(event);
  return (
    <div>
      {!show && <Header setShowSearch={setShowSearch} showSearch={showSearch} />}
      <div>
        <DraggableModal show={show} onClose={handleClose}>
          <StyledAvatar index={0} />
        </DraggableModal>
      </div>
      <main>
        <div
          onClick={handleShow}
          onKeyDown={handleShow}
          className="  flex cursor-pointer flex-col items-center "
          style={{ paddingTop: `${px(29)}` }}
        >
          {event?.image ? (
            <img
              alt="avatar"
              style={{
                width: px(40),
                height: px(40),
                borderRadius: px(40),
              }}
              src={`${process.env.REACT_APP_STATIC_URL}${event?.image}`}
            />
          ) : (
            <Icon
              className="cursor-pointer"
              width={px(40)}
              height={px(40)}
              viewBox="0 0 40 40"
              type="USERPHOTO"
            />
          )}

          <h1 style={{ fontSize: `${px(32)}`, lineHeight: `${px(43)}` }} className="line-clamp-1">
            {event?.name}
          </h1>
          <h1 style={{ fontSize: `${px(20)}`, lineHeight: `${px(26)}` }}>{`ID: ${zeroId}`}</h1>
        </div>

        <div
          style={{
            paddingTop: `${px(10)}`,
            paddingLeft: `${px(15)}`,
            paddingRight: `${px(15)}`,
            paddingBottom: px(10),
          }}
        >
          {userObjectData?.(id)?.map(item => (
            <div
              className={`flex cursor-pointer flex-row items-center  ${
                item.id === userObjectData?.(id).length
                  ? ''
                  : 'border-b-solid border-b-[1px] border-b-black'
              }`}
              style={{
                paddingTop: `${px(19)}`,
                paddingBottom: item.bottom,
                height: px(70),
              }}
              key={item.id}
              onClick={() => navigeRoute(item?.link)}
              onKeyDown={() => navigeRoute(item?.link)}
            >
              {item?.iconName && (
                <div
                  style={{
                    width: `${px(48)}`,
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
              <h1
                className="font-normal "
                style={{
                  fontSize: `${px(20)}`,
                  lineHeight: `${px(26)}`,
                }}
              >
                {item.name}
              </h1>
            </div>
          ))}
        </div>
        <Banner />
        <div
          style={{
            paddingBottom: px(10),
          }}
        >
          <section className="home__ad home__ad--2">
            <div className="container">
              <Link to="https://https://yudginstudio.by" target="_blank">
                <img src={ad2Image} className="home__ad-image" alt="home-ad-2" />
              </Link>
            </div>
          </section>
        </div>
        <Footer />
        <ScrollUpToTopArrow
          scrollActive={scrollActiveBottom}
          handleScrollToTop={handleScrollToTop}
        />
      </main>
    </div>
  );
};
