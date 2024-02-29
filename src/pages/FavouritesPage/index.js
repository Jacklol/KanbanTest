import { MapButton } from '@components/map-btn';
import SettingsButton from '@components/settings-button';
import { useContext, useEffect, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router';

import FavouritesCards from '../../components/favourites-cards';
import { Icon } from '../../components/Icon';
import { StateContext } from '../../components/state-provider';
import { px } from '../../constants/Px';
import { authSelector } from '../../selectors/auth';
import { favouritesSelector } from '../../selectors/favourites';
import { TypesIcon } from '../../types/TypesIcon';

export const FavouritesPage = () => {
  const navigate = useNavigate();
  const { showSearch, setShowSearch } = useContext(StateContext);
  const [scrollActive, setScrollActive] = useState(false);
  const prevScrollTop = useRef(0);
  const cards = useSelector(favouritesSelector);
  const auth = useSelector(authSelector);

  const handleNavigateMap = () => {
    navigate('/map');
  };

  const handleNavigateBack = () => {
    navigate(-1);
  };

  useEffect(() => {
    const handleScroll = () => {
      const { scrollTop } = document.documentElement;
      if (scrollTop > prevScrollTop.current) {
        setScrollActive(false);
      } else if (scrollTop < prevScrollTop.current) {
        setScrollActive(true);
      }
      prevScrollTop.current = scrollTop;

      /* const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight; */
      /* setScrollActiveBottom(window.scrollY >= scrollableHeight - 800); */
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!auth) navigate('/login');
  }, []);

  return (
    <>
      <div className="home-add-popup-container" style={{ height: px(60) }}>
        <div className="home-add-popup-container-overflow" style={{ height: px(60) }}>
          <div className="home-add-popup-content">
            <p className="absolute w-full text-center leading-[27px]" style={{ top: px(21) }}>
              Избранное
            </p>
            <div className="search-menu-item-preferences-close" onClick={handleNavigateBack}>
              <Icon type={TypesIcon.CLOSE} width={px(17)} height={px(17)} viewBox="0 0 17 17" />
            </div>
          </div>
        </div>
      </div>
      <section
        style={{
          position: 'relative',
          paddingTop: px(80),
          paddingBottom: px(20),
          zIndex: 5,
          minWidth: px(320),
          /* width: '100vw', */
        }}
        className={cards?.filter(card => !card?.event.deletedAt)?.length > 0 ? 'bg-green z-[5]' : 'z-[5] bg-white'}
      >
        {cards?.filter(card => !card?.event.deletedAt)?.length === 0 && (
          <div className="container" style={{ width: '100%' }}>
            <p
              className="text-center  font-normal "
              style={{ color: 'rgba(0, 0, 0, 0.5)', fontSize:px(20),lineHeight:px(26) }}
            >
              Ничего не найдено
            </p>
          </div>
        )}
        <div className="container" style={{ width: '100%' }}>
          <div className="row events-cards-container show-all">
            <FavouritesCards />
          </div>
        </div>
      </section>
      <div
        style={{ bottom: '54px' }}
        className={`bottom_overlay-buttons ${scrollActive ? 'scroll-active' : 'scroll-no-active'}`}
      >
        <SettingsButton showSearch={showSearch} setShowSearch={setShowSearch} />
        <MapButton onClick={handleNavigateMap} />
      </div>
    </>
  );
};
