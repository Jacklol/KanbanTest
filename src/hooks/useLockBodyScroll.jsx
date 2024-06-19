import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export const useLockBodyScroll = () => {
  useEffect(() => {
    if (!document.documentElement.classList.contains('lock')) {
      document.documentElement.classList.add('lock');
      return () => {
        document.documentElement.classList.remove('lock');
      };
    }
  }, []);
};

export const useLockBodyScrollChangePage = () => {
  const location = useLocation();

  useEffect(() => {
    if (document.documentElement.classList.includes === 'hidden-scroll') {
      document.documentElement.classList.remove('hidden-scroll');
    }
  }, [location.pathname]);
};
