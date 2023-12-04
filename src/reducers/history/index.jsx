import { createReducer } from '@reduxjs/toolkit';
import { getHistory } from '../../actions/history';

export const history = createReducer({}, (builder) => {
  builder.addCase(getHistory.fulfilled, (state, { payload }) => ({
    ...state,
    history: { ...payload?.data },
  }));
});
