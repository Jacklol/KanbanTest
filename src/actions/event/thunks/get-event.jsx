import * as authApi from '@/api/event';
import { createRequest } from '@/helpers/api/createRequest';
import { createAsyncThunk } from '@reduxjs/toolkit';


export const GET_EVENT = 'event/get-event';


export const getEvent = createAsyncThunk(
 GET_EVENT,
  createRequest({
    type: GET_EVENT,
    loader: (data) => authApi.getEvent(data),
  }),
);
