import { useCallback, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { io } from 'socket.io-client';

import { authSelector } from '../selectors/auth';
import { profileSelector } from '../selectors/profile';

const useNotificationCount = trigger => {
  const [unreadNotificationsCount, setUnreadNotificationsCount] = useState(0);
  const auth = useSelector(authSelector);
  const profile = useSelector(profileSelector);

  /* useEffect(() => {
    const socketFunction = async () => {
      if (auth && profile?.id) {
        const socket = io(`${process.env.REACT_APP_STATIC_URL}`, {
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
  }, [JSON.stringify(profile)]); */

  useEffect(() => setUnreadNotificationsCount(0), [trigger]);

  return unreadNotificationsCount;
};

export default useNotificationCount;
