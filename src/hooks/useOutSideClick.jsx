import { useEffect } from 'react';

export const useOutSideClick = (ref, callback) => {
    useEffect(() => {
        window.addEventListener('mousedown', callback);

        return () => window.removeEventListener('mousedown', callback);
    }, [ref, callback]);
};
