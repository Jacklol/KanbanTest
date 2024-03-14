import StatusCode from '@types/Errors';
import axios from 'axios';
import { config } from '../../config';
import { ServerRequestError } from './errors';
import { refresh } from '../../api/auth';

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
    return await axiosInstance(options);
  } catch (error) {
    const isAuthorizeError = error.response.status === StatusCode.UNAUTHORIZED;

    if (isAuthorizeError) {
      try {
        await refresh();
      } catch {
        console.log('request refresh error');
      }

      try {
       return await axiosInstance(options);
      } catch (error_) {
        throw new ServerRequestError(error_.message, error_?.response.status, error_?.response?.data);
      }
    }
  }
};
