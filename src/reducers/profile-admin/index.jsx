import { createReducer } from '@reduxjs/toolkit';

import { getAdmins } from '../../actions/profile-admin';

export const profileAdmin = createReducer({}, (builder) => {
  builder.addCase(getAdmins.fulfilled, (state, { payload }) => ({
    ...state,
    admins: payload?.data,
  }));
});
