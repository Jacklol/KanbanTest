import { createAsyncThunk } from '@reduxjs/toolkit';
import { createRequest } from '@/helpers/api/createRequest';
import * as eventAdminApi from '@/api/event-admin';

export const ADD_ADMIN = 'event-admin/addAdmin';

export const addFavourites = createAsyncThunk(
    ADD_ADMIN,
    createRequest({
        type: ADD_ADMIN,
        loader: (data) => eventAdminApi.addAdmin(data),
    }),
);
