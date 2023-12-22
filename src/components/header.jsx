import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { getProfile } from '../actions/profile';
import { px } from '../constants/Px';
import { authSelector, isBiometricSelector, isCodeSelector } from '../selectors/auth';
import { profileSelector } from '../selectors/profile';
import { TypesIcon } from '../types/TypesIcon';
import { Icon } from './Icon';
import DraggableModal from './draggable-modal';
import Search from './search';

export const Header = ({ menuToggleOpen, showFilter, showSearch, setShowSearch, firstLetter }) => {
  const dispatch = useDispatch();
  const { pathname, state } = useLocation();
  const navigate = useNavigate();

  const auth = useSelector(authSelector);
  const profile = useSelector(profileSelector);
  const isBiometric = useSelector(isBiometricSelector);
  const isCode = useSelector(isCodeSelector);

  const [searchMenuOpen, setSearchMenuOpen] = useState(false);

  useEffect(() => {
    if (!profile?.id) {
      dispatch(getProfile());
    }
  }, [profile?.id]);

  return (
    <header className='header'>
      <nav className='header__navbar navbar'>
        <ul className={`navbar__items ${menuToggleOpen && 'center'}`}>
          <li
            className='navbar__item navbar-item '
            style={{ marginRight: px(6), marginLeft: px(-6) }}
          >
            <div
              className='navbar-item__link '
              onClick={() => {
                setShowSearch(true);
              }}
            >
              <div>
                <Icon
                  type={TypesIcon.BLACKSEARCH}
                  width={px(21.357)}
                  height={px(21.358)}
                  viewBox={'0 0 21.357 21.358'}
                />
              </div>
            </div>
          </li>

          {!auth && (
            <Link className='text-black' to='/'>
              <p className='navbar__item-text whitespace-nowrap'>бронируй и играй</p>
            </Link>
          )}
          {auth && (
            <li className='navbar__item navbar-item'>
              <Link className='navbar-item__link' to='/'>
                <Icon
                  type={TypesIcon.GOLF}
                  width={px(25.213)}
                  height={px(30.251)}
                  viewBox={'0 0 25.213 30.251'}
                />
              </Link>
            </li>
          )}
          {auth && (
            <li
              className='navbar__item navbar-item'
              onClick={() => {
                navigate(
                  pathname === '/user-account'
                    ? `${state?.prevPath ? state?.prevPath : `/user-account`}`
                    : '/user-account',
                  {
                    state: { prevPath: pathname },
                  },
                );
              }}
            >
              <div className='navbar-item__link'>
                {!menuToggleOpen && (
                  <Icon
                    type={TypesIcon.BURGERMENU}
                    width={px(22)}
                    height={px(18)}
                    viewBox={'0 0 22 18'}
                  />
                )}
                {menuToggleOpen && (
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    width='17'
                    height='17'
                    viewBox='0 0 17 17'
                    className='navbar-item__icon--close'
                  >
                    <path
                      id='Контур_531'
                      data-name='Контур 531'
                      d='M9.439,8.5l7.366-7.366A.664.664,0,1,0,15.866.2L8.5,7.562,1.133.2a.664.664,0,0,0-.939.939L7.561,8.5.194,15.867a.664.664,0,0,0,.939.939L8.5,9.44l7.366,7.366a.664.664,0,1,0,.939-.939Z'
                      transform='translate(0 -0.001)'
                      fill='#3f3f3f'
                    />
                  </svg>
                )}
              </div>
            </li>
          )}
          {auth && (
            <li className='navbar__item navbar-item'>
              <Link className='navbar-item__link notifications' to={'/login'}>
                <span>15</span>
                <Icon
                  type={TypesIcon.HEADERBELL}
                  width={px(19.901)}
                  height={px(22.643)}
                  viewBox={'0 0 19.901 22.643'}
                />
              </Link>
            </li>
          )}

          <li className='navbar__item navbar-item'>
            <Link
              className='navbar-item__link'
              to={`${auth ? '/profile' : isCode || isBiometric ? '/face-id' : '/login'}`}
            >
              {profile?.id ? (
                <div
                  style={{ height: px(40), width: px(40) }}
                  className='border-solid border-black rounded-[50%] border-opacity-50 border-[1px] flex items-center justify-center'
                >
                  <p
                    className='font-light text-black'
                    style={{ fontSize: px(32), lineHeight: px(43) }}
                  >
                    {profile?.name?.charAt(0)?.toUpperCase()}
                  </p>
                </div>
              ) : (
                <Icon
                  type={TypesIcon.HEADERPROFILE}
                  width={px(40)}
                  height={px(40)}
                  viewBox={'0 0 40 40'}
                />
              )}
            </Link>
          </li>
        </ul>
      </nav>

      <DraggableModal
        show={showSearch}
        onClose={() => {
          setShowSearch(false);
        }}
      >
        <Search searchMenuOpen={searchMenuOpen} setSearchMenuOpen={setSearchMenuOpen} />
      </DraggableModal>
      {showFilter}
    </header>
  );
};

export default Header;
