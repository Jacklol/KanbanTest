import * as authApi from '@/api/event';
import { createRequest } from '@/helpers/api/createRequest';
import { createAsyncThunk } from '@reduxjs/toolkit';

export const ADD_EVENT = 'event/addEvent';

export const addEvent = createAsyncThunk(
  ADD_EVENT,
  createRequest({
    type: ADD_EVENT,
    loader: (data) => authApi.addEvent(data),
  }),
);
