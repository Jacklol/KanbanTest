import { createSelector } from '@reduxjs/toolkit';

export const selectRoot = ({ router }) => router;

export const selectLocation = createSelector(selectRoot, (route) => route.location);
