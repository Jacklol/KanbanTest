import React, { useEffect, useRef, useState } from 'react';
import { QrReader } from 'react-qr-reader';
import { useNavigate } from 'react-router';

import { Button } from '@/components';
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
        perm.onchange = () => setPermissionState(perm.state);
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
        stream.getTracks().forEach(t => t.stop());
      })
      .catch(err => {
        setError(err);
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
        <div style={{ color: 'red', textAlign: 'center', padding: '1rem' }}>
          Доступ к камере не предоставлен. Нажмите кнопку ниже, чтобы запросить доступ.
          <Button
            type="button"
            onClick={handleRequestPermission}
            style={{ display: 'block', margin: '0.5rem auto' }}
          >
            Запросить доступ
          </Button>
        </div>
      )}
      {permissionState === 'granted' && (
        <QrReader
          key={readerKey}
          containerStyle={{ height: '100vh', width: px(320) }}
          delay={300}
          onResult={handleResult}
          style={{ width: px(768) }}
          constraints={{ facingMode: 'environment' }}
        />
      )}
      {error && (
        <div style={{ color: 'red', textAlign: 'center', padding: '1rem' }}>
          Нет доступа к камере. Проверьте разрешения в настройках браузера.
        </div>
      )}
    </div>
  );
};

export default ScannerPage;
