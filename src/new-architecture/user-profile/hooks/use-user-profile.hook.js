import { useContext } from 'react';

import { userProfileContext } from '../context';

export const useUserProfile = () => {
  const context = useContext(userProfileContext);

  if (context === undefined) {
    throw new Error('userProfileContext must be inside a UserProfileProvider');
  }

  return context;
};

export default useUserProfile;
