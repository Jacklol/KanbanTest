import { createAsyncThunk } from '@reduxjs/toolkit';
import { createRequest } from '@/helpers/api/createRequest';
import * as authApi from '@/api/profile';

export const GET_PROFILE = 'profile/getProfile';

export const getProfile = createAsyncThunk(
    GET_PROFILE,
    createRequest({
        type: GET_PROFILE,
        loader: (data) => authApi.getProfile(data),
    }),
);