import React, { useContext, useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useLocation, useNavigate } from 'react-router-dom';

import { getProfile } from '../../actions/profile';
import ad2Image from '../../assets/images/ad-2.png';
import { Footer, Header, ScrollUpToTopArrow, StyledAvatar } from '../../components';
import { Banner } from '../../components/banner';
import { DraggableModal } from '../../components/draggable-modal';
import { Icon } from '../../components/Icon';
import { StateContext } from '../../components/state-provider';
import { UserProfilePageMenuOptions, UserProfilePageOptions } from '../../constants/Component';
import { addLeadingZeros } from '../../constants/Function';
import { px } from '../../constants/Px';
import { Modal } from '../../new-architecture/shared';
import { profileSelector } from '../../selectors/profile';

export const UserProfile = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const prevScrollTop = useRef(0);

  const profile = useSelector(profileSelector);

  const [scrollActiveBottom, setScrollActiveBottom] = useState(false);
  const { showSearch, setShowSearch, show, handleClose, handleShow } = useContext(StateContext);

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const navigeRoute = link => {
    navigate(`/${link}`, { state: { prevPath: pathname } });
  };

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
    if (!profile?.id) {
      dispatch(getProfile());
    }
  }, [profile?.id]);
  useEffect(() => {
    if (show) {
      document.documentElement.classList.add('lock');
    } else {
      document.documentElement.classList.remove('lock');
    }
    return () => document.documentElement.classList.remove('lock');
  });
  useEffect(() => {
    if (showSearch) {
      document.documentElement.classList.add('lock');
    } else {
      document.documentElement.classList.remove('lock');
    }
    return () => document.documentElement.classList.remove('lock');
  });

  const zeroId = addLeadingZeros(profile?.id);
  const number = profile?.name?.length + profile?.surname?.length;
  return (
    <div>
      {!show && <Header profile={profile} setShowSearch={setShowSearch} showSearch={showSearch} />}
      <Modal isOpen={show} onClose={handleClose}>
        <StyledAvatar index={0} />
      </Modal>
      <main>
        <div
          onClick={handleShow}
          className="  flex cursor-pointer flex-col items-center "
          style={{ paddingTop: `${px(29)}` }}
        >
          {profile?.profileImage?.url ? (
            <img
              alt="avatar"
              style={{
                width: px(40),
                height: px(40),
                borderRadius: px(40),
              }}
              src={`${process.env.REACT_APP_STATIC_URL}${profile?.profileImage?.url}`}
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

          <h1 style={{ fontSize: `${px(32)}`, lineHeight: `${px(43)}` }}>
            {number <= 15 ? `${profile?.name} ${profile.surname}` : profile?.name}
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
          {UserProfilePageMenuOptions?.map(item => (
            <div
              className={`flex cursor-pointer flex-row items-center  ${
                item.id === UserProfilePageMenuOptions.length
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
          className=" flex flex-col items-start"
          style={{ paddingLeft: `${px(15)}`, paddingRight: `${px(15)}` }}
        >
          <div
            className="w-full"
            style={{
              fontSize: `${px(32)}`,
              lineHeight: `${px(43)}`,
              paddingTop: `${px(20)}`,
            }}
          >
            Добавить кабинет
          </div>
          <p className="font-normal" style={{ fontSize: `${px(15)}`, lineHeight: `${px(20)}` }}>
            Создавайте и управляйте. Делитесь своим опытом и зарабатывайте.
          </p>
        </div>
        <div
          style={{
            paddingBottom: px(10),
          }}
        >
          <div
            style={{
              paddingTop: ` ${px(10)}`,
              marginBottom: `${px(10)}`,
              paddingRight: `${px(15)}`,
              paddingLeft: `${px(15)}`,
            }}
          >
            <div className="border-[2px] border-solid border-black border-opacity-30">
              {UserProfilePageOptions?.map(item => (
                <div
                  key={item.id}
                  className={`flex  
                flex-row items-center border-opacity-30 ${
                  item.id === 3 ? 'border-b-0' : 'border-b-solid border-b-[2px] border-black'
                }`}
                  onClick={item.id === 1 ? () => navigeRoute(`profile`) : () => {}}
                  onKeyDown={item.id === 1 ? () => navigeRoute(`profile`) : () => {}}
                >
                  <h1
                    className="
                    font-normal "
                    style={{
                      fontSize: `${px(20)}`,
                      lineHeight: `${px(26)}`,
                      paddingTop: px(22),
                      paddingBottom: px(22),
                      paddingLeft: `${px(18)}`,
                    }}
                  >
                    {item.name}
                  </h1>
                </div>
              ))}
            </div>
          </div>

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
