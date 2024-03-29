import { useCallback, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

import { authSelector } from '../selectors/auth';

const useNotificationCount = (profile, trigger) => {
  const [unreadNotificationsCount, setUnreadNotificationsCount] = useState();
  const auth = useSelector(authSelector);

  const onMessage = useCallback(event => {
    try {
      const data = JSON.parse(event.data);
      setUnreadNotificationsCount(prevCount => (prevCount ?? 0) + (data.unreadCount ?? 0));
    } catch (error) {
      console.error('Error parsing event data:', error);
    }
  }, []);

  const onError = useCallback(error => {
    console.error('EventSource error:', error);
  }, []);

  // eslint-disable-next-line consistent-return
  useEffect(() => {
    if (auth) {
      const eventSource = new EventSource(`${process.env.REACT_APP_API_URL}/notification/count`, {
        withCredentials: true,
      });

      eventSource.addEventListener('message', onMessage);
      eventSource.addEventListener('error', onError);

      return () => {
        eventSource.close();
        eventSource.removeEventListener('message', onMessage);
        eventSource.removeEventListener('error', onError);
      };
    }
  }, [profile, onMessage, onError]);

  useEffect(() => setUnreadNotificationsCount(0), [trigger]);

  return unreadNotificationsCount;
};

export default useNotificationCount;
