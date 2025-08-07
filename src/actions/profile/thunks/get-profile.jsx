import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '@/api/profile';
import { createRequest } from '@/helpers/api/createRequest';

import { clearAuth } from '../../auth';
import { clearProfile } from '../clear-profile';

export const GET_PROFILE = 'profile/getProfile';

const onFail = () => async (dispatch) => {
    dispatch(clearProfile());
    dispatch(clearAuth());
  };

export const getProfile = createAsyncThunk(
    GET_PROFILE,
    createRequest({
        type: GET_PROFILE,
        loader: (data) => authApi.getProfile(data),
        onFail,
    }),
    
);