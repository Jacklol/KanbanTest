import { request } from '../../helpers/api/request';

const URL = 'reservation/preview';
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
  saleData,
  optionIds,
}) => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: URL,
    method: METHOD,
    data: {
      sectionId,
      rateId,
      startDate,
      endDate,
      guestsCount,
      helpersCount,
      isCaught,
      isWithoutNorm,
      isWithNorm,
      saleData,
      optionIds,
    },
  });

  return response;
};
