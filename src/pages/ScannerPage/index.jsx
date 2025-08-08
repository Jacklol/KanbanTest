import React, { useEffect, useState } from 'react';
import { QrReader } from 'react-qr-reader';
import { useNavigate } from 'react-router';

import { Button, TruncatedText } from '@/components';
import { px } from '@/constants/Px';
import { BackButton } from '@/new-architecture/shared';

const ScannerPage = () => {
  const navigate = useNavigate();
  const [readerKey, setReaderKey] = useState(Date.now());
  const [error, setError] = useState(null);
  const [permissionState, setPermissionState] = useState(null);

  const handleResult = (result, error) => {
    if (result) {
      const url = result?.text;

      if (url.startsWith('http')) {
        window.location.replace(url);
      } else {
        window.history.replaceState(null, '', url);
        window.dispatchEvent(new PopStateEvent('popstate'));
      }
    }

    if (error) {
      console.info(error);
    }
  };

  useEffect(() => {
    const requestCamera = async () => {
      try {
        await navigator.mediaDevices.getUserMedia({ video: true });
        setReaderKey(Date.now());
        setError(null);
      } catch (error_) {
        console.error(error_);
        setError(error_);
        setPermissionState('denied');
      }
    };

    if (navigator.permissions) {
      navigator.permissions.query({ name: 'camera' }).then(perm => {
        setPermissionState(perm.state);
        perm.addEventListener('change', () => setPermissionState(perm.state));
        if (perm.state === 'granted') {
          requestCamera();
        }
      });
    } else {
      setPermissionState('prompt');
    }

    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        requestCamera();
      }
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => document.removeEventListener('visibilitychange', onVisibilityChange);
  }, []);

  const handleRequestPermission = () => {
    setError(null);
    navigator.mediaDevices
      .getUserMedia({ video: true })
      .then(stream => {
        setPermissionState('granted');
        setError(null);
        setReaderKey(Date.now());
        for (const t of stream.getTracks()) t.stop();
      })
      .catch(error_ => {
        setError(error_);
        setPermissionState('denied');
      });
  };

  return (
    <div>
      <BackButton
        onClick={() => {
          window.scrollTo(0, 0);
          navigate('/user-account');
        }}
      />
      {permissionState !== 'granted' && (
        <div
          style={{
            width: px(320),
            paddingLeft: px(15),
            paddingRight: px(15),
          }}
        >
          <div
            style={{
              paddingTop: px(29),
              paddingBottom: px(6),
              fontSize: px(32),
              lineHeight: px(32),
            }}
          >
            Сканирование <br /> QR-кода билета
          </div>
          <TruncatedText
            data={{
              textBefore:
                'Разрешите приложению использовать доступ к камере на этом устройстве, чтобы проверять подлинность',
              textAfter:
                'Разрешите приложению использовать доступ к камере на этом устройстве, чтобы проверять подлинность электронных билетов',
              lines: 3,
              textLength: 90,
            }}
          />
          <Button
            onClick={handleRequestPermission}
            style={{
              width: px(290),
              position: 'absolute',
              left: '50%',
              transform: 'translate(-50%)',
              marginBottom: 0,
              marginTop: 0,
              height: px(60),
              bottom: px(137.5),
            }}
            borderRadius={0}
          >
            Разрешить
          </Button>
        </div>
      )}
      {permissionState === 'granted' && (
        <QrReader
          onResult={handleResult}
          constraints={{ facingMode: 'environment' }}
          containerStyle={{ width: px(320), height: px(280), padding: 0, margin: 0 }}
          videoContainerStyle={{ width: px(320), height: px(280), padding: 0, margin: 0 }}
          videoStyle={{ width: px(320), height: px(280), objectFit: 'cover' }}
        />
      )}
      {/* {error && (
        <div style={{ color: 'red', textAlign: 'center', padding: '1rem' }}>
          Нет доступа к камере. Проверьте разрешения в настройках браузера.
        </div>
      )} */}
    </div>
  );
};

export default ScannerPage;
