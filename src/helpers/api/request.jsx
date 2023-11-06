import StatusCode from '@types/Errors';
import axios from 'axios';
import { config } from '../../config';
import { ServerRequestError } from './errors';

import { authRefresh } from '../../api/auth';

let refreshing = false;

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

    if (error?.response?.status === 401) {

      if (!refreshing) {
        refreshing = true;
        try {
         await authRefresh()

        } catch (error) {
          console.log('что-то пошло не так')
        } 
       
       
      }
  }

/*     throwNetworkError(typedError); */

    const {
      message,
      response: { status = StatusCode.INTERNAL_SERVER_ERROR } = {},
    } = typedError || {};

    throw new ServerRequestError(message, status, typedError?.response?.data);
  }
};
