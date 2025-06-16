import React, { useEffect, useState, useRef } from 'react';
import { QrReader } from 'react-qr-reader';
import { useNavigate } from 'react-router';

import { BackButton } from '@/new-architecture/shared';

const ScannerPage = () => {
  const navigate = useNavigate();
  const [readerKey, setReaderKey] = useState(Date.now());
  const [error, setError] = useState(null);
  const videoRef = useRef(null);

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
      }
    };

    requestCamera();

    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        requestCamera();
      }
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => document.removeEventListener('visibilitychange', onVisibilityChange);
  }, []);

  return (
    <div>
      <BackButton
        onClick={() => {
          window.scrollTo(0, 0);
          navigate('/user-account');
        }}
      />
      <QrReader
        key={readerKey}
        containerStyle={{ height: '100vh', width: '100vw' }}
        delay={300}
        onResult={handleResult}
        style={{ width: '100%' }}
        constraints={{ facingMode: 'environment' }}
      />
      {error && (
        <div style={{ color: 'red', textAlign: 'center', padding: '1rem' }}>
          Нет доступа к камере. Проверьте разрешения в настройках браузера.
        </div>
      )}
    </div>
  );
};

export default ScannerPage;
