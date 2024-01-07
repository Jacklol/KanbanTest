import { createSelector } from '@reduxjs/toolkit';

export const selectRoot = ({ eventReview }) => eventReview;
export const feedbackSelector = createSelector(selectRoot, (eventReview) => eventReview?.feedback);
export const feedbackRatingSelector = createSelector(selectRoot, (eventReview) => eventReview?.rating);
