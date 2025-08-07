import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '@/api/appeal';

import { createRequest } from '../../../helpers/api/createRequest';

export const GET_ALL_APPEAL = 'appeal/getAllAppeal';

export const getAllAppeal = createAsyncThunk(
    GET_ALL_APPEAL,
    createRequest({
        type: GET_ALL_APPEAL,
        loader: (data) => authApi.getAllAppeal(data),
    }),
);
