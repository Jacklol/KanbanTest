import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getProfile } from '../actions/profile';
import { px } from '../constants/Px';
import { profileSelector } from '../selectors/profile';
import { TypesIcon } from '../types/TypesIcon';
import { Icon } from './Icon';
import { useNavigate } from 'react-router';

export const HeaderWithSearch = ({ setSearchReq }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate(); 

  const profile = useSelector(profileSelector);
  const [search, setSearch] = useState(false);
  const [searchValue, setSearchValue] = useState('');

  const closeSearch = () => {
    setSearchValue('');
    setSearchReq('');
    setSearch(false);
  };

  const handleClose = () => {
    navigate(-1);
  };

  const handleKeyPress = (event) => {
    if (event.key === 'Escape') {
      setSearchValue('');
    }
    if (event.key === 'Enter') {
      setSearchReq(searchValue);
    }
    if (event.key === 'Backspace') {
      if (searchValue.length) setSearchReq(searchValue.slice(0, -1));
    }
  };

  useEffect(() => {
    if (!profile?.id) {
      dispatch(getProfile());
    }
  }, [profile?.id]);

  useEffect(() => {
    if (searchValue?.length >= 3) setSearchReq(searchValue);
  }, [searchValue])

  const handleChangeSearch = () => {
    setSearch(true);
  };

  return (
    <header className='header'>
      <nav className='header__navbar navbar'>
        <div className='flex items-center'>
          <div onClick={handleClose} className='cursor-pointer'>
            <Icon
              type={TypesIcon.COLORBACK}
              viewBox='0 0 11.61 19.762'
              width={px(11.61)}
              height={px(19.762)}
            />
          </div>
          <div
            style={{
              marginLeft: !search ? px(58.39) : px(46.39),
              marginRight: !search && px(105.85),
              width: search && px(175),
              height: search && px(40),
              paddingLeft: search && px(12),
              paddingRight: search && px(11),
              borderRadius: search && px(50),
              gap: px(4.8),
            }}
            className={`${
              search &&
              'flex items-center border-solid border-black  border-opacity-30 border-[1px]'
            } cursor-pointer`}
            onClick={handleChangeSearch}
          >
            <Icon
              type={TypesIcon.BLACKSEARCH}
              width={px(21.357)}
              height={px(21.358)}
              viewBox={'0 0 21.357 21.358'}
            />
            {search && (
              <input
                placeholder='Искать...'
                className='header__input w-full outline-none'
                style={{ height: px(36), fontSize: px(20), lineHeight: px(26) }}
                value={searchValue}
                onKeyDown={handleKeyPress}
                onChange={(e) => {
                  setSearchValue(e.target.value);
                }}
              />
            )}
          </div>
          {!search && (
            <div
              className='cursor-pointer'
              style={{
                paddingRight: px(24),
              }}
            >
              <Icon
                type={TypesIcon.HEADERBELL}
                width={px(19.901)}
                height={px(22.643)}
                viewBox={'0 0 19.901 22.643'}
              />
            </div>
          )}

          {search ? (
            <div
              style={{ height: px(38), width: px(40) }}
              className='flex items-center justify-center cursor-pointer'
              onClick={closeSearch}
            >
              <Icon type={TypesIcon.CLOSE} viewBox='0 0 17 17' width={px(17)} height={px(17)} />
            </div>
          ) : (
            <div>
              <div
                style={{ height: px(40), width: px(40) }}
                className='border-solid border-black rounded-[50%] border-opacity-50 border-[1px] flex items-center justify-center cursor-pointer'
              >
                <p
                  className='font-light text-black'
                  style={{ fontSize: px(32), lineHeight: px(43) }}
                >
                  {profile?.name?.charAt(0)?.toUpperCase()}
                </p>
              </div>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
};

export default HeaderWithSearch;
