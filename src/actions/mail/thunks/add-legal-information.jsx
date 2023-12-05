import { createAsyncThunk } from '@reduxjs/toolkit';
import { createRequest } from '@/helpers/api/createRequest';
import * as authApi from '@/api/mail';

export const ADD_LEGAL_INFORMATION = 'mail/addLegalInformation';

export const addLegalInformation = createAsyncThunk(
    ADD_LEGAL_INFORMATION,
    createRequest({
        type: ADD_LEGAL_INFORMATION,
        loader: (data) => authApi.addLegalInformation(data),
    }),
);