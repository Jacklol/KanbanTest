import { request } from '../../helpers/api/request';

const URL = 'reservation';
const METHOD = 'POST';

export const setObjectReservation = async ({
  id,
  sectionId,
  rateId,
  startDate,
  endDate,
  guestsCount,
  helpersCount,
  isCaught,
  isWithoutNorm,
  isWithNorm,
  optionIds,
}) => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: URL,
    method: METHOD,
    data: {
      id,
      sectionId,
      rateId,
      startDate,
      endDate,
      guestsCount,
      helpersCount,
      isCaught,
      isWithoutNorm,
      isWithNorm,
      optionIds,
    },
  });

  return response;
};
