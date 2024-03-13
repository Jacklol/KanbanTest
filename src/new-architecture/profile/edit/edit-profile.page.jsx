import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { getProfile, getProfileById } from '../../../actions/profile';
import { SettingProfileComponent } from '../../../components/setting-profile-component';
import { authActiveIdSelector, authActiveType } from '../../../selectors/auth';
import { profileByIdSelector, profileSelector } from '../../../selectors/profile';
import { useProfile } from '../hooks';
import { CompetitionForm, ObjectForm } from './components';
import { ProfileForm } from './components/profile-form';
import { useLocation } from 'react-router';
/* import { eventSelector } from '../../../selectors/event'; */

export const EditProfilePage = () => {
  const activeType = useSelector(authActiveType);
  const activeId = useSelector(authActiveIdSelector);
  const dispatch = useDispatch();
  const { pathname, hash } = useLocation();
  const profile = useSelector(
    activeType === 'administeredProfile' ? profileByIdSelector : profileSelector,
  );
  /* const event = useSelector(eventSelector); */

  const {
    data: { object, competition },
  } = useProfile();

  /* console.log(object || event); */

  useEffect(() => {
    if (hash.includes('#')) window.location.href = '#contacts';
    else window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    if (profile?.id) {
      dispatch(getProfileById({ id: activeId }));
    } else {
      dispatch(getProfile());
    }
  }, [profile?.id]);

  return (
    <div className="global-container ">
      <main>
        {object &&
        Object?.values?.(object)?.length &&
        (activeType === 'object' || activeType === 'administeredObject') ? (
          <ObjectForm object={object} />
        ) : competition &&
          (activeType === 'competition' || activeType === 'administeredCompetition') &&
          Object?.values?.(competition)?.length ? (
          <CompetitionForm competition={competition} />
        ) : (
          <ProfileForm profile={profile} />
        )}
      </main>
    </div>
  );
};
