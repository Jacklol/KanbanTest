import { request } from '../../helpers/api/request';

const URL = 'reservation/previews';
const METHOD = 'POST';

export const setObjectReservationsPreview = async ({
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
    headers: {
      'Access-Control-Allow-Credentials': 'true',
    },
    url: URL,
    method: METHOD,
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
  });

  return response;
};
