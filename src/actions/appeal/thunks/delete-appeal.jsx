import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '@/api/appeal';

import { createRequest } from '../../../helpers/api/createRequest';

export const DELETE_APPEAL = 'appeal/deleteAppeal';

export const deleteAppeal = createAsyncThunk(
    DELETE_APPEAL,
    createRequest({
        type: DELETE_APPEAL,
        loader: (data) => authApi.deleteAppeal(data),
    }),
);
