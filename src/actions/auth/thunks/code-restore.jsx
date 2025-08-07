import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '@/api/auth';
import { createRequest } from '@/helpers/api/createRequest';

export const CODE_RESTORE = 'auth/codeRestore';

export const codeRestore = createAsyncThunk(
    CODE_RESTORE,
    createRequest({
        type: CODE_RESTORE,
        loader: (data) => authApi.codeRestore(data),
    }),
);