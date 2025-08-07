import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '@/api/profile';
import { createRequest } from '@/helpers/api/createRequest';

export const PROFILE_AVATAR = 'profile/profileAvatar';

export const profileAvatar = createAsyncThunk(
    PROFILE_AVATAR,
    createRequest({
        type: PROFILE_AVATAR,
        loader: (data) => authApi.profileAvatar(data),
    }),
);