import { createAsyncThunk } from '@reduxjs/toolkit';
import { createRequest } from '@/helpers/api/createRequest';
import * as authApi from '@/api/profile';

export const DELETE_PROFILE_AVATAR = 'profile/deleteProfileAvatar';

export const deleteProfileAvatar = createAsyncThunk(
    DELETE_PROFILE_AVATAR,
    createRequest({
        type: DELETE_PROFILE_AVATAR,
        loader: (data) => authApi.deleteProfileAvatar(data),
    }),
);