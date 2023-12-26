import { createSelector } from '@reduxjs/toolkit';

export const selectRoot = ({ eventObject }) => eventObject;
export const eventObjectSelector = createSelector(selectRoot, (eventObject) => eventObject?.object);

export const imagesObjectSelector = createSelector(selectRoot, (eventObject) => eventObject?.images);
