import { createAsyncThunk } from '@reduxjs/toolkit';
import { createRequest } from '@/helpers/api/createRequest';
import * as authApi from '@/api/auth';
import { addModal } from '../../modal/addModal';

export const SIGNUP = 'auth/signUp';


export const signUp = createAsyncThunk(
    SIGNUP,
    createRequest({
        type: SIGNUP,
        loader: (data) => authApi.signUp(data),
    
    }),
);