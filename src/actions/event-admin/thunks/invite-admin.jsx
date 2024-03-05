/* eslint-disable import/no-unresolved */
import { createAsyncThunk } from '@reduxjs/toolkit';

import * as eventAdminApi from '@/api/event-admin';
import { createRequest } from '@/helpers/api/createRequest';

export const ADD_EVENT_ADMIN = 'event-admin/addEventAdmin';

export const addEventAdmin = createAsyncThunk(
  ADD_EVENT_ADMIN,
  createRequest({
    type: ADD_EVENT_ADMIN,
    loader: data => eventAdminApi.addEventAdmin(data),
  }),
);
