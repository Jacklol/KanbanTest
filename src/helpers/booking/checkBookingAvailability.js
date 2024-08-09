export const checkBookingAvailability = (object = {}) => {
  if (typeof object !== 'object') return false;
  return object?.available === true;
};

export default checkBookingAvailability;
