import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '@/api/appeal';

import { createRequest } from '../../../helpers/api/createRequest';

export const GET_SINGLE_APPEAL = 'appeal/getSingleAppeal';

export const getSingleAppeal = createAsyncThunk(
    GET_SINGLE_APPEAL,
    createRequest({
        type: GET_SINGLE_APPEAL,
        loader: (data) => authApi.getSingleAppeal(data),
    }),
);
