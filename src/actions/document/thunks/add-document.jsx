import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '@/api/document';
import { createRequest } from '@/helpers/api/createRequest';

export const ADD_DOCUMENT = 'document/addDocument';

export const addDocument = createAsyncThunk(
    ADD_DOCUMENT,
    createRequest({
        type: ADD_DOCUMENT,
        loader: (data) => authApi.addDocument(data),
    }),
);