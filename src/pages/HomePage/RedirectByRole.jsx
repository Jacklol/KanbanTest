import { useEffect } from 'react';
import { useNavigate } from 'react-router';

import { profileTypes } from '@/constants/Component';

const RedirectByRole = ({ auth, activeType, activeID }) => {
  const navigate = useNavigate();
  useEffect(() => {
    if (!auth) return;
    if (activeType === undefined || activeType === profileTypes.ADMINISTERED_PROFILE) return;

    if (activeType === profileTypes.OBJECT || activeType === profileTypes.ADMINISTERED_OBJECT) {
      navigate(`/object/${activeID}`);
    } else if (
      activeType === profileTypes.COMPETITION ||
      activeType === profileTypes.ADMINISTERED_COMPETITION
    ) {
      navigate(`/competition/${activeID}`);
    } else if (
      activeType === profileTypes.GUIDE ||
      activeType === profileTypes.ADMINISTERED_GUIDE
    ) {
      navigate(`/guide/${activeID}`);
    }
  }, [auth, activeType, activeID, navigate]);
  return null;
};

export default RedirectByRole;
