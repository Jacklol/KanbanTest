import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '@/api/profile';
import { createRequest } from '@/helpers/api/createRequest';

export const DELETE_PROFILE = 'profile/deleteProfile';

export const deleteProfile = createAsyncThunk(
    DELETE_PROFILE,
    createRequest({
        type: DELETE_PROFILE,
        loader: (data) => authApi.deleteProfile(data),
    }),
);