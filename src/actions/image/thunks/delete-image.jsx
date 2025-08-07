import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '@/api/image';
import { createRequest } from '@/helpers/api/createRequest';

export const DELETE_IMAGE = 'image/deleteImage';

export const deleteImage = createAsyncThunk(
    DELETE_IMAGE,
    createRequest({
        type: DELETE_IMAGE,
        loader: (data) => authApi.deleteImage(data),
    }),
);