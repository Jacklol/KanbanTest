import * as authApi from '@/api/auth';
import { createRequest } from '@/helpers/api/createRequest';
import { createAsyncThunk } from '@reduxjs/toolkit';

import { clearProfile } from '../../profile';
import { clearAuth } from '../clear-auth';
import { getFavourites } from '../../favourites';

export const LOGOUT = 'auth/logout';


const onSuccess =  () =>async  dispatch => {
    dispatch(clearProfile());
    dispatch(clearAuth());
    dispatch(getFavourites());
};

const onFail = () => async (dispatch) => {
    dispatch(clearProfile());
    dispatch(clearAuth());
 
  };

export const logout = createAsyncThunk(
    LOGOUT,
    createRequest({
        type: LOGOUT,
        loader: (data) => authApi.logout(data),
        onSuccess,
        onFail
    }),
);