import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export const useLockBodyScroll = () => {
    useEffect(() => {
        const overflowValueBody = document.body.style.overflow;

        document.body.style.overflow = 'hidden';
        document.body.classList.add('hidden-scroll');

        return () => {
            document.body.style.overflow = overflowValueBody;
            document.body.classList.remove('hidden-scroll');
        };
    }, []);
};

export const useLockBodyScrollChangePage = () => {
    const location = useLocation();

    useEffect(() => {
        const overflowValueBody = document.body.style.overflow;

        if (overflowValueBody === 'hidden') {
            document.body.style.overflow = 'visible';
            document.body.classList.remove('hidden-scroll');
        }
    }, [location.pathname]);
};
