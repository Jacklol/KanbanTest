/* eslint-disable import/no-unresolved */
import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '@/api/attachment';
import { createRequest } from '@/helpers/api/createRequest';

export const GET_ATTACHMENT = 'attachment/get-attachment';

export const getAttachment = createAsyncThunk(
  GET_ATTACHMENT,
  createRequest({
    type: GET_ATTACHMENT,
    loader: data => authApi.getAttachment(data),
  }),
);
