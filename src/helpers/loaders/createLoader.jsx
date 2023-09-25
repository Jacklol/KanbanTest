import { LoaderState } from '@/types/Loaders/LoaderState';

export const createLoader = (loader) => ({
    state: LoaderState.PENDING,
    name: loader,
});
