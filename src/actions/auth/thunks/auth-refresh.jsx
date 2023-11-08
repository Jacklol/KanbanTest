import { createAsyncThunk } from '@reduxjs/toolkit';
import { createRequest } from '@/helpers/api/createRequest';
import * as authApi from '@api/auth';
import { clearProfile } from '../../profile';
import { clearAuth } from '../clear-auth';

export const AUTH_REFRESH = 'auth/authRefresh';


const onFail = () => async dispatch => {
  console.log('error');
/*   if (error?.data?.status === 401) { */
       dispatch(clearProfile());
       dispatch(clearAuth());
/*   } */
};



export const authRefresh = createAsyncThunk(
  AUTH_REFRESH,
  createRequest({
    type: AUTH_REFRESH,    
    loader: (data) => authApi.authRefresh(data),
    onFail,
  }),
);
