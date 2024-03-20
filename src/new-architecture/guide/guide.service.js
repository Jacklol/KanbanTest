import { getCompetitionEvent, getGuideCabinet } from '../../api/guide';

export const getGuide = async ({ competitionId }) => {
  const [cabinet /* , competitions */] = (
    await Promise.allSettled([
      getGuideCabinet({ id: competitionId }),
      /* getCompetitionEvent({ id: competitionId }), */
    ])
  ).map(item => item?.value?.data);

  return {
    cabinet,
    /* competitions, */
  };
};
