import { createSelector } from '@reduxjs/toolkit';

export const selectRoot = ({ eventReview }) => eventReview;
export const selectRootNoAuth = ({ eventReviewNoAuth }) => eventReviewNoAuth;
export const feedbackSelector = createSelector(selectRoot, eventReview => eventReview?.feedback);
export const feedbackSelectorNoAuth = createSelector(
  selectRootNoAuth,
  eventReviewNoAuth => eventReviewNoAuth?.feedbackNoAuth,
);

export const feedbackRatingSelector = createSelector(
  selectRoot,
  eventReview => eventReview?.rating,
);
export const feedbackRatingSelectorNoAuth = createSelector(
  selectRootNoAuth,
  eventReviewNoAuth => eventReviewNoAuth?.ratingNoAuth,
);
