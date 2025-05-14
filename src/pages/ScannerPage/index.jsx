import React from 'react';
import { QrReader } from 'react-qr-reader';
import { useNavigate } from 'react-router';

import { BackButton } from '@/new-architecture/shared';

const ScannerPage = () => {
  const navigate = useNavigate();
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

  return (
    <div>
      <BackButton
        onClick={() => {
          window.scrollTo(0, 0);
          navigate('/user-account');
        }}
      />
      <QrReader
        containerStyle={{ height: '100vh', width: '100vw' }}
        delay={300}
        onResult={handleResult}
        style={{ width: '100%' }}
        constraints={{ facingMode: 'environment' }}
      />
    </div>
  );
};

export default ScannerPage;
