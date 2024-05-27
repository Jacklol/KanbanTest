import { useCallback, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { io } from 'socket.io-client';

import { authSelector } from '../selectors/auth';
import { profileSelector } from '../selectors/profile';

const useNotificationCount = trigger => {
  const [unreadNotificationsCount, setUnreadNotificationsCount] = useState(0);
  const auth = useSelector(authSelector);
  const profile = useSelector(profileSelector);

  useEffect(() => {
    const socketFunction = async () => {
      if (auth && profile?.id) {
        const socket = io(`${import.meta.env.VITE_REACT_APP_STATIC_URL}`, {
          cors: {
            origin: 'http://localhost:3000',
          },
          extraHeaders: {
            'X-User-Id': profile?.id,
          },
        });

        // eslint-disable-next-line no-inner-declarations
        function onFooEvent(value) {
          setUnreadNotificationsCount(value?.count);
        }

        socket?.on('unreadCount', onFooEvent);

        return () => {
          socket?.disconnect();
          socket?.off('unreadCount', onFooEvent);
        };
      }
    };

    socketFunction();
  }, [JSON.stringify(profile)]);

  /* const onMessage = useCallback(event => {
    try {
      const data = JSON.parse(event.data).unreadCount ?? 0;
      setUnreadNotificationsCount(prevCount => prevCount + data);
    } catch (error) {
      console.error('Error parsing event data:', error);
    }
  }, []);

  const onError = useCallback(error => {
    console.error('EventSource error:', error);
  }, []);

  useEffect(() => {
    if (auth) {
      const eventSource = new EventSource(`${process.env.VITE_REACT_APP_API_URL}/notification/count`, {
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
  }, [onMessage, onError]); */

  useEffect(() => setUnreadNotificationsCount(0), [trigger]);

  return unreadNotificationsCount;
};

export default useNotificationCount;
