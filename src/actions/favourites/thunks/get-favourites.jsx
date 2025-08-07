import { createAsyncThunk } from '@reduxjs/toolkit';

import * as favouritesApi from '@/api/favourites';
import { createRequest } from '@/helpers/api/createRequest';

export const GET_FAVOURITES = 'favourites/getFavourites';

export const getFavourites = createAsyncThunk(
    GET_FAVOURITES,
    createRequest({
        type: GET_FAVOURITES,
        loader: (data) => favouritesApi.getFavourites(data),
    }),
);