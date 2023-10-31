
import { createSelector } from '@reduxjs/toolkit';

export const selectRoot = ({ profile }) => profile;

export const profileSelector = createSelector(selectRoot, (profile) => profile?.profile?.data);



