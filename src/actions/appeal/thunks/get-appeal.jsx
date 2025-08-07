import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '@/api/appeal';

import { createRequest } from '../../../helpers/api/createRequest';

export const GET_APPEAL = 'appeal/getAppeal';

export const getAppeal = createAsyncThunk(
    GET_APPEAL,
    createRequest({
        type: GET_APPEAL,
        loader: (data) => authApi.getAppeal(data),
    }),
);
