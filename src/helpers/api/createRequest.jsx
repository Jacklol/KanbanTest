import { addLoader, updateLoader } from '../../actions/loaders';
import { refresh } from '../../api/auth';
import { selectLoadersByName } from '../../selectors/loaders';
import StatusCode from '../../types/Errors';
import { LoaderState } from '../../types/Loaders/LoaderState';

export const createRequest =
  ({ loader, onSuccess, onFail, type, shouldUpdateLoader = true }) =>
  // eslint-disable-next-line sonarjs/cognitive-complexity
  async (argument, thunkAPI) => {
    try {
      const { state: loaderState } = selectLoadersByName(type)(thunkAPI.getState()) || {};
      const isChangeLoaderState = loaderState === LoaderState.FULFILLED && shouldUpdateLoader;

      if (!loaderState || isChangeLoaderState) {
        thunkAPI.dispatch(addLoader(type));
      }

      const result = await loader(argument, thunkAPI);

      if (onSuccess) {
        await thunkAPI.dispatch(onSuccess(result));
      }

      return Promise.resolve(thunkAPI.fulfillWithValue(result)).then(
        thunkAPI.dispatch(updateLoader(type, LoaderState.FULFILLED)),
      );
    } catch (error) {
      const typedError = error;
      const isAuthorizeError = typedError.statusCode === StatusCode.UNAUTHORIZED;

      if (isAuthorizeError) {
        try {
          await refresh();
        } catch {
          console.log('refresh error');
        }

        try {
          const result = await loader(argument, thunkAPI);
          thunkAPI.dispatch(updateLoader(type, LoaderState.FULFILLED));

          return thunkAPI.fulfillWithValue(result);
        } catch (error_) {
          if (onFail) {
            thunkAPI.dispatch(onFail(typedError));
          }

          return thunkAPI.rejectWithValue(error_);
        }
      }

      if (onFail) {
        thunkAPI.dispatch(onFail(error));
      }

      return Promise.reject(thunkAPI.rejectWithValue(error)).then(
        thunkAPI.dispatch(updateLoader(type, LoaderState.REJECT)),
      );
    }
  };
