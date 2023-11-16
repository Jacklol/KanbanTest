import * as authApi from '@/api/event';
import { createRequest } from '@/helpers/api/createRequest';
import { createAsyncThunk } from '@reduxjs/toolkit';


export const DELETE_EVENT = 'event/deleteEvent';

export const deleteEvent = createAsyncThunk(
  DELETE_EVENT,
  createRequest({
    type: DELETE_EVENT,
    loader: (data) => authApi.deleteEvent(data),
  }),
);
