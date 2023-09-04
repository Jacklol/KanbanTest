import { useEffect } from 'react';
import { createPortal } from 'react-dom';

export const Portal = ({ children, getHTMLElementId }) => {
  const mount = document.getElementById(getHTMLElementId);
  const el = document.createElement('div');

  console.log(mount, el);

  useEffect(() => {
    if (mount) mount.appendChild(el);
    return () => {
      if (mount) mount.removeChild(el);
    };
  }, [el, mount]);

  if (!mount) return null;
  return createPortal(children, el);
};

export default Portal;
