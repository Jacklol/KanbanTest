import React, { useContext, useEffect } from 'react';
import { Header, Menu } from '../../components';
import { StateContext } from '../../components/state-provider';
import { getProfile } from '../../actions/profile';
import { useDispatch, useSelector } from 'react-redux';
import { profileSelector } from '../../selectors/profile';

export const UserAccount = () => {
  const { showSearch, setShowSearch } = useContext(StateContext);
  const dispatch = useDispatch();

  const profile = useSelector(profileSelector);

  useEffect(() => {
    if (!profile?.id) {
      dispatch(getProfile());
    }
  }, [profile?.id]);

  return (
    <div className='global-container'>
      <main>
        <div className='bg-[white] h-screen'>
          <Header profile={profile} setShowSearch={setShowSearch} showSearch={showSearch} />
          <Menu />
        </div>
      </main>
    </div>
  );
};
