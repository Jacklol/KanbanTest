import { createAsyncThunk } from '@reduxjs/toolkit';

import { createRequest } from '@/helpers/api/createRequest';

import * as authApi from '../../../api/user';

export const GET_USER = 'user/getUser';

export const getUser = createAsyncThunk(
    GET_USER,
    createRequest({
        type: GET_USER,
        loader: (data) => authApi.getUser(data),
    }),
);