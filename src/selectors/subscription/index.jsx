
import { createSelector } from '@reduxjs/toolkit';

export const selectRoot = ({ isSubscription }) => isSubscription;
export const subscribeSelector = createSelector(selectRoot, (isSubscription) => isSubscription?.isSubscribed);


