import 'react-toastify/dist/ReactToastify.css';

import { toast } from 'react-toastify';
export const notify = (text) => {
  toast(text, {
    position: 'bottom-center',
    autoClose: 5000,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
    progressClassName: 'toastProgress'
  });
};
export const notifySuccess = (text) => {
  toast.success(text, {
    position: 'bottom-center',
    autoClose: 1000,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
    progressClassName: 'toastProgress'
  });
};

export const notifyInfo = (text) => {
  toast.success(text, {
    position: 'bottom-center',
    autoClose: 3000,
    toastId: 'success1',
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
    progressClassName: 'toastProgress'
  });
};

export const notifyError = (text) => {
  toast.error(text, {
    position: 'bottom-center',
    autoClose: 3000,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
    progressClassName: 'toastProgress'
  });
};

export const notifyWarning = (text) => {
  toast.warning(text, {
    position: 'bottom-center',
    autoClose: 3000,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
    progressClassName: 'toastProgress'
  });
};
