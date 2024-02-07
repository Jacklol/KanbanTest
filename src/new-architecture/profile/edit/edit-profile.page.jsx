import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { getProfile } from '../../../actions/profile';
import { SettingProfileComponent } from '../../../components/setting-profile-component';
import { profileSelector } from '../../../selectors/profile';
import { useProfile } from '../hooks';
import { ObjectForm } from './components';
import { ProfileForm } from './components/profile-form';

export const EditProfilePage = () => {
  const dispatch = useDispatch();

  const profile = useSelector(profileSelector);
  const {
    data: { object },
  } = useProfile();

  useEffect(() => {
    if (!profile?.id) {
      dispatch(getProfile());
    }
  }, [profile?.id]);

  return (
    <div className="global-container ">
      <main>
        {object && Object?.values?.(object)?.length ? (
          <ObjectForm object={object} />
        ) : (
          <ProfileForm profile={profile} />
        )}
      </main>
    </div>
  );
};
