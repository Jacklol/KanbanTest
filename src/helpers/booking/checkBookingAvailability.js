export const checkBookingAvailability = (object = {}) => {
  if (typeof object !== 'object') return false;

  // eslint-disable-next-line sonarjs/prefer-single-boolean-return
  if (object?.subscriptions?.length > 0) return true;

  return false;
};

export default checkBookingAvailability;
