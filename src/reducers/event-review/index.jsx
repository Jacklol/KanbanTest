import { createReducer } from '@reduxjs/toolkit';
import { getObjectFeedback } from '../../actions/event-review';



export const eventReview = createReducer({}, (builder) => {
  builder.addCase(getObjectFeedback.fulfilled, (state, { payload }) => ({
    ...state,
    feedback: payload?.data?.data,
  }));
});
