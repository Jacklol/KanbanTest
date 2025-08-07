import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '@/api/profile';
import { createRequest } from '@/helpers/api/createRequest';

export const PROFILE_PASSPORT = 'profile/profilePassport';

export const profilePassport = createAsyncThunk(
    PROFILE_PASSPORT,
    createRequest({
        type: PROFILE_PASSPORT,
        loader: (data) => authApi.profilePassport(data),
    }),
);