import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '@/api/profile';
import { createRequest } from '@/helpers/api/createRequest';

export const DELETE_PROFILE_AVATAR = 'profile/deleteProfileAvatar';

export const deleteProfileAvatar = createAsyncThunk(
    DELETE_PROFILE_AVATAR,
    createRequest({
        type: DELETE_PROFILE_AVATAR,
        loader: (data) => authApi.deleteProfileAvatar(data),
    }),
);