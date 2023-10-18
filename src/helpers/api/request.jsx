import axios from 'axios';
import { Cookies } from 'react-cookie';
import StatusCode from '@types/Errors';
import { ServerRequestError, throwNetworkError } from './errors';
import { config } from '../../config';
import { notifySuccess } from '../../api/helpers/alertNotification';

export const axiosInstance = axios.create({
  withCredentials: true,
});

export const getApiPath = () => {
  const { baseUrl } = config;
  return `${baseUrl}`;
};

export const request = async ({
  headers = {},
  method = 'GET',
  url,
  data,
  params,
  responseType,
  onUploadProgress,
}) => {







  const options = {
    headers,
    method,
    params,
    responseType,
    data,
    onUploadProgress,  
    url: `${getApiPath()}/${url}`,
  };

  try {
    return await axiosInstance(options)
  } catch (error) {
    const typedError = error;

    throwNetworkError(typedError);

    const {
      message,
      response: { status = StatusCode.INTERNAL_SERVER_ERROR } = {},
    } = typedError || {};

    throw new ServerRequestError(message, status, typedError?.response?.data);
  }
};
