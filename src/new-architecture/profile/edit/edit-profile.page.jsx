import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { getProfile } from '../../../actions/profile';
import { SettingProfileComponent } from '../../../components/setting-profile-component';
import { authActiveType } from '../../../selectors/auth';
import { profileSelector } from '../../../selectors/profile';
import { useProfile } from '../hooks';
import { CompetitionForm, ObjectForm } from './components';
import { ProfileForm } from './components/profile-form';

export const EditProfilePage = () => {
  const dispatch = useDispatch();
  const activeType = useSelector(authActiveType);

  const profile = useSelector(profileSelector);
  const {
    data: { object, competition },
  } = useProfile();

  useEffect(() => {
    if (!profile?.id) {
      dispatch(getProfile());
    }
  }, [profile?.id]);

  return (
    <div className="global-container ">
      <main>
        {object && activeType === 'object' && Object?.values?.(object)?.length ? (
          <ObjectForm object={object} />
        ) : competition && activeType === 'competition' && Object?.values?.(competition)?.length ? (
          <CompetitionForm competition={competition} />
        ) : (
          <ProfileForm profile={profile} />
        )}
      </main>
    </div>
  );
};
