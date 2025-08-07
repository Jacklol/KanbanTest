import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '@/api/profile';
import { createRequest } from '@/helpers/api/createRequest';

export const PROFILE_SOCIALS = 'profile/profileSocials';

export const profileSocials = createAsyncThunk(
    PROFILE_SOCIALS,
    createRequest({
        type: PROFILE_SOCIALS,
        loader: (data) => authApi.profileSocials(data),
    }),
);