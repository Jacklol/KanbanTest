import { createReducer } from '@reduxjs/toolkit';
import { loginEnd, logout, verify } from '../../actions/auth/thunks';
import { clearAuth } from '../../actions/auth/clear-auth';
import { profileAuthCode } from '../../actions/profile';

export const auth = createReducer({}, (builder) => {
  builder.addCase(loginEnd.fulfilled, (state, { payload }) => ({
    ...state,
    auth: payload?.status === 201 ? true : false,
    isBiometric: payload?.data?.isBiometric,
    isCode:  payload?.data?.isCode,
  }));
  builder.addCase(verify.fulfilled, (state, { payload }) => ({
    ...state,
    auth: payload?.status === 201 ? true : false,

  }));
    builder.addCase(logout.fulfilled, (state, { payload }) => ({
    ...state,
    auth: false,
  }));
  builder.addCase(clearAuth, () => ({
    auth: false,
  }));
  builder.addCase(profileAuthCode.fulfilled, (state, { payload }) => ({
    ...state,
    isCode:  payload?.data?.authCode,
  }));
});

