import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '../../../api/section/update-section';
import { createRequest } from '../../../helpers/api/createRequest';

export const SECTION_UPDATE = 'section/section-update';

export const sectionUpdate = createAsyncThunk(
  SECTION_UPDATE,
  createRequest({
    type: SECTION_UPDATE,
    loader: data => authApi.sectionUpdate(data),
  }),
);
