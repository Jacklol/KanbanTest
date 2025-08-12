import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

import { addNotificationSubscribe, getVapidPublicKey } from '@/api/notification';
import { px } from '@/constants/Px';
import { authSelector } from '@/selectors/auth';

function urlBase64ToUint8Array(base64String) {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replaceAll('-', '+').replaceAll('_', '/');
  const rawData = window.atob(base64);
  return Uint8Array.from([...rawData].map(char => char.codePointAt(0)));
}

const PushModal = () => {
  const [open, setOpen] = useState(() => localStorage.getItem('pushModalClosed') === 'false');
  const auth = useSelector(authSelector);
  const [browser, setBrowser] = useState({});
  const [os, setOs] = useState({});

  useEffect(() => {
    let mounted = true;
    (async () => {
      const { UAParser } = await import('ua-parser-js');
      if (!mounted) return;
      const parser = new UAParser();
      const { browser, os } = parser.getResult();
      setBrowser(browser);
      setOs(os);
    })();
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    const checkPushPermission = async () => {
      const browserPushAllowed = Notification.permission === 'granted';

      if (browserPushAllowed) {
        setOpen(false);
        localStorage.setItem('pushModalClosed', 'true');
      } else {
        setTimeout(() => {
          setOpen(true);
          localStorage.setItem('pushModalClosed', 'false');
        }, 5000);
      }
    };

    if ('Notification' in window && auth) {
      checkPushPermission();
    }
  }, [auth]);

  useEffect(() => {
    function onStorage(e) {
      if (e.key === 'pushModalClosed') {
        setOpen(e.newValue === 'false');
      }
    }
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  if (!open) return null;

  const handleAcceptPush = async () => {
    try {
      if ('Notification' in window && Notification.permission !== 'granted') {
        const permission = await Notification.requestPermission();
        if (permission !== 'granted') {
          setOpen?.(false);
          return;
        }
      } else {
        setOpen?.(false);
        return;
      }

      if ('serviceWorker' in navigator) {
        const { data } = await getVapidPublicKey();
        const registration = await navigator.serviceWorker.ready;
        const subscription = await registration.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey: urlBase64ToUint8Array(data?.publicKey),
        });

        await addNotificationSubscribe({
          ...subscription.toJSON(),
          device: `${browser?.name || ''} ${browser?.version || ''} / ${os?.name || ''} ${os?.version || ''}`,
        });
      }
    } catch (error) {
      console.error('Ошибка при подписке на push-уведомления:', error);
    } finally {
      setOpen(false);
      localStorage.setItem('pushModalClosed', 'true');
    }
  };
  return (
    <div
      className="fixed flex justify-between bg-white"
      style={{
        border: '1px solid #0B83FE',
        borderRadius: px(5),
        width: px(290),
        height: px(40),
        left: px(15),
        bottom: px(28),
        padding: `${px(6)} ${px(10)}`,
        zIndex: 50,
      }}
    >
      <p
        style={{
          fontSize: px(10),
          lineHeight: px(14),
          fontWeight: 400,
          width: px(219),
          display: 'flex',
          alignItems: 'center',
        }}
      >
        Разрешить отправку&nbsp;
        <Link
          to={auth ? '/login' : '/notification-devices'}
          className="text-[#0B83FE]"
          style={{ fontSize: px(10), lineHeight: px(14), fontWeight: 700 }}
        >
          Push - уведомлений.
        </Link>
      </p>
      <p
        aria-hidden
        className="text-[#0B83FE] hover:text-[#39ca1c]"
        style={{ fontSize: px(20), lineHeight: px(27), fontWeight: 400 }}
        onClick={() => handleAcceptPush()}
      >
        Ok
      </p>
    </div>
  );
};

export default PushModal;
