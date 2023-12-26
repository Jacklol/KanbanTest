import * as authApi from '@/api/attachment';
import { createRequest } from '@/helpers/api/createRequest';
import { createAsyncThunk } from '@reduxjs/toolkit';

export const UPDATE_ATTACHMENT = 'attachment/updateAttachment';


export const updateAttachment = createAsyncThunk(
  UPDATE_ATTACHMENT,
  createRequest({
    type: UPDATE_ATTACHMENT,
    loader: (data) => authApi.updateAttachment(data),
 
  }),
);
