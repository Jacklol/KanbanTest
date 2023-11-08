import { createAsyncThunk } from '@reduxjs/toolkit';
import { createRequest } from '@/helpers/api/createRequest';
import * as authApi from '@/api/image';

export const DELETE_IMAGE = 'image/deleteImage';

export const deleteImage = createAsyncThunk(
    DELETE_IMAGE,
    createRequest({
        type: DELETE_IMAGE,
        loader: (data) => authApi.deleteImage(data),
    }),
);