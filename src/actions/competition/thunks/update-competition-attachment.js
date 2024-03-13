/* eslint-disable import/no-unresolved */
import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '@/api/competition';
import { createRequest } from '@/helpers/api/createRequest';

export const UPDATE_COMPETITION_ATTACHMENT = 'attachment/updateCompetitionAttachment';

export const updateCompetitionAttachment = createAsyncThunk(
  UPDATE_COMPETITION_ATTACHMENT,
  createRequest({
    type: UPDATE_COMPETITION_ATTACHMENT,
    loader: data => authApi.updateCompetitionAttachment(data),
  }),
);
