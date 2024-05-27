/* eslint-disable camelcase */
/* eslint-disable security/detect-object-injection */
/* eslint-disable no-restricted-syntax */
import { getCompetitionCabinet } from '../../../api/competition';
import { getEvent } from '../../../api/event';
import { getGuideCabinet } from '../../../api/guide';
import { getLocations } from '../../../api/location';
import { request } from '../../../helpers/api/request';

// eslint-disable-next-line consistent-return
export const getProfile = async ({ objectId, activeType }) => {
  try {
    const subscriptions = await request({
      url: `subscriptions`,
    }).then(({ data }) =>
      data?.filter(
        ({ type }) =>
          type ===
          (activeType === 'object'
            ? 'OBJECT_SUB'
            : activeType === 'guide'
              ? 'GUIDE_SUB'
              : activeType === 'competition'
                ? 'COMPETITION_SUB'
                : null),
      ),
    );

    console.log('GOT all subs', subscriptions, objectId);

    if (activeType === 'object' || activeType === 'administeredObject') {
      const [locations, object] = (
        await Promise.allSettled([getLocations({ id: objectId }), getEvent({ id: objectId })])
      )
        // eslint-disable-next-line unicorn/no-await-expression-member
        .map(item => item?.value?.data); // TODO: current object
      // Inject sectors for each location with their group
      const injectedLocations = await Promise.all(
        locations?.map?.(location => ({
          ...location,
          sections: location?.sections?.map?.(sector => ({
            ...sector,
            priceGroup: location?.prices?.find?.(({ id }) => id === sector?.priceId),
            promotionGroup: location?.promotions?.find?.(({ id }) => id === sector?.promotionId),
            discountGroup: location?.discounts?.find?.(({ id }) => id === sector?.discountId),
            accessGroup: location?.allowanceSectionGroups?.find?.(
              ({ id }) => id === sector?.sectionAllowanceGroupId,
            ),
          })),
        })),
      );

      return {
        locations: injectedLocations,
        object,
        subscriptions: subscriptions?.map(s => ({
          ...s,
          owned: object?.subscriptions?.find(o => o.subscription === s.type),
        })),
        competition: {},
        guide: {},
      };
    }

    if (activeType === 'competition' || activeType === 'administeredCompetition') {
      const [competition] = (await Promise.allSettled([getCompetitionCabinet({ id: objectId })]))
        // eslint-disable-next-line unicorn/no-await-expression-member
        .map(item => item?.value?.data); // TODO: current object

      return {
        locations: [],
        object: {},
        competition,
        subscriptions: subscriptions?.map(s => ({
          ...s,
          owned: competition?.subscriptions?.find(o => o.subscription === s.type),
        })),
        guide: {},
      };
    }

    if (activeType === 'guide' || activeType === 'administeredGuide') {
      const [guide] = (await Promise.allSettled([getGuideCabinet({ id: objectId })]))
        // eslint-disable-next-line unicorn/no-await-expression-member
        .map(item => item?.value?.data); // TODO: current object

      return {
        locations: [],
        object: {},
        competition: {},
        subscriptions: subscriptions?.map(s => ({
          ...s,
          owned: guide?.subscriptions?.find(o => o.subscription === s.type),
        })),
        guide,
      };
    }
  } catch (error) {
    console.log(error);

    return {
      locations: [],
      object: {},
      competition: {},
      subscriptions: [],
      guide: {},
    };
  }
};
