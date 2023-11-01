import { createAsyncThunk } from '@reduxjs/toolkit';
import { createRequest } from '@/helpers/api/createRequest';
import * as authApi from '@/api/profile';

export const UPDATE_PROFILE = 'profile/updateProfile';

export const updateProfile = createAsyncThunk(
    UPDATE_PROFILE,
    createRequest({
        type: UPDATE_PROFILE,
        loader: (data) => authApi.updateProfile(data),
    }),
);