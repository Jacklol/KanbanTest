import { createSelector } from '@reduxjs/toolkit';

export const selectRoot = ({ contacts }) => contacts;
export const contactsSelector = createSelector(selectRoot, (contacts) => contacts?.contact);
