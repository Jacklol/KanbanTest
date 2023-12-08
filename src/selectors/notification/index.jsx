
import { createSelector } from '@reduxjs/toolkit';


export const selectRoot = ({ notification }) => notification;

export const notificationSelector = createSelector(selectRoot, (notification) => notification?.notification);
export const notificationEventsSelector = createSelector(selectRoot, (notification) => notification?.events);



