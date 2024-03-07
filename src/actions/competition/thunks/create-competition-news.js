import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '../../../api/competition';
import { createRequest } from '../../../helpers/api/createRequest';

export const CREATE_COMPETITION_NEWS = 'competition/createCompetitionNews';

export const createCompetitionNews = createAsyncThunk(
  CREATE_COMPETITION_NEWS,
  createRequest({
    type: CREATE_COMPETITION_NEWS,
    loader: data => authApi.createCompetitionNews(data),
  }),
);
