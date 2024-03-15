import { createSelector } from '@reduxjs/toolkit';

export const selectRoot = ({ card }) => card;
export const cardSelector = createSelector(selectRoot, card => card?.card);
export const cardsSelector = createSelector(selectRoot, card => card?.cards);
export const cardsSliderSelector = createSelector(selectRoot, card => card?.cardsSlider);
