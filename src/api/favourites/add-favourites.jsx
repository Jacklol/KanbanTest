import { request } from '@/helpers/api/request';

export const addFavourites = async data =>
  request({
    url: `favourites`,
    method: 'POST',
    data: {
      eventId: data?.EventContact ? data?.id : null,
      competitionCabinetId: data?.contacts ? data?.id : null,
      guideId: data?.contact ? data?.id : null,
    },
  });
