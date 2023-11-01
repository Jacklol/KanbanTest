import { createAsyncThunk } from '@reduxjs/toolkit';
import { createRequest } from '@/helpers/api/createRequest';
import * as authApi from '@/api/profile';

export const PROFILE_AUTHCODE = 'profile/profileAuthCode';

export const profileAuthCode = createAsyncThunk(
    PROFILE_AUTHCODE,
    createRequest({
        type: PROFILE_AUTHCODE,
        loader: (data) => authApi.profileAuthCode(data),
    }),
);