import { createReducer } from '@reduxjs/toolkit';
import { authCodeDelete, authCodeUpdate, loginBiometric, loginCode, loginEnd, logout, signupBiometric, verify } from '../../actions/auth/thunks';
import { clearAuth } from '../../actions/auth/clear-auth';


export const auth = createReducer({}, (builder) => {
  builder.addCase(loginEnd.fulfilled, (state, { payload }) => ({
    ...state,
    auth: payload?.status === 201 ? true : false,
    isBiometric: payload?.data?.isBiometric,
    isCode: payload?.data?.isCode,
  }));
  builder.addCase(loginBiometric.fulfilled, (state, { payload }) => ({
    ...state,
    auth:  true ,

  }));
  builder.addCase(loginCode.fulfilled, (state, { payload }) => ({
    ...state,
    auth: true,

  }));
  builder.addCase(authCodeUpdate.fulfilled, (state, { payload }) => ({
    ...state,
    isCode: payload?.data?.isCode,
  }));
  builder.addCase(signupBiometric.fulfilled, (state, { payload }) => ({
    ...state,
    isBiometric: payload?.data?.isBiometric,
  }))
  builder.addCase(authCodeDelete.fulfilled, (state, { payload }) => ({
    ...state,
    isCode: false,
  }));
  builder.addCase(verify.fulfilled, (state, { payload }) => ({
    ...state,
    auth: payload?.status === 201 ? true : false,
  }));
  builder.addCase(logout.fulfilled, (state, { payload }) => ({
    ...state,
    auth: false,
  }));
  builder.addCase(clearAuth, (state) => ({
    ...state,
    auth: false,
  }));
});
