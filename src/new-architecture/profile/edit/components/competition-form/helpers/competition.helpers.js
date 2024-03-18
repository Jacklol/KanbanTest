/* eslint-disable no-undef */
import { addLeadingZeros } from '../../../../../../constants/Function';
import { INITIAL_COMPETITION_FIELDS } from '../constants/competition.constants';

export const mapCompetitionToFields = object => {
  if (!object) return INITIAL_COMPETITION_FIELDS;

  return {
    createdById: object?.createdById,
    name: object?.name,
    description: object?.description,
    attachments: object?.attachments
      ?.filter?.(
        att => att?.type !== 'GALLERY' && att?.type !== 'SCHEMA' && att?.type !== 'PROTOCOL',
      )
      ?.map(({ url, type: t }, index) => ({
        src: `${process.env.REACT_APP_STATIC_URL}${url}`,
        first: index === 0,
        key: t?.toLowerCase(),
      })),
    gallery: object?.attachments
      ?.filter?.(att => att?.type === 'GALLERY')
      ?.sort?.((a, b) => a.priority - b.priority)
      ?.map(({ url }, index) => ({
        src: `${process.env.REACT_APP_STATIC_URL}${url}`,
        first: index === 0,
      })),
    schemas: object?.attachments
      ?.filter?.(att => att?.type === 'SCHEMA')
      ?.map(({ url }) => `${process.env.REACT_APP_STATIC_URL}${url}`),
    protocols: object?.attachments
      ?.filter?.(att => att?.type === 'PROTOCOL')
      ?.map(({ url }) => `${process.env.REACT_APP_STATIC_URL}${url}`),
    contacts: {
      coordinates: object?.contacts?.coordinates?.join?.(', '),
      country: object?.contacts?.country,
      region: object?.contacts?.region,
      district: object?.contacts?.district,
      town: object?.contacts?.town,
      street: object?.contacts?.street,
      email: object?.contacts?.email,
      mainPhone: object?.contacts?.mainPhone,
      mainPhoneStartTime:
        object?.contacts?.mainPhoneStartTime ??
        INITIAL_COMPETITION_FIELDS?.contacts?.mainPhoneStartTime,
      mainPhoneEndTime:
        object?.contacts?.mainPhoneEndTime ??
        INITIAL_COMPETITION_FIELDS?.contacts?.mainPhoneEndTime,
      secondaryPhone: object?.contacts?.secondaryPhone,
      secondaryPhoneStartTime:
        object?.contacts?.secondaryPhoneStartTime ??
        INITIAL_COMPETITION_FIELDS?.contacts?.secondaryPhoneStartTime,
      secondaryPhoneEndTime:
        object?.contacts?.secondaryPhoneEndTime ??
        INITIAL_COMPETITION_FIELDS?.contacts?.secondaryPhoneEndTime,
      websiteLink: object?.contacts?.websiteLink,
      secondaryWebsiteLink: object?.contacts?.secondaryWebsiteLink,
      socialPageLink: object?.contacts?.socialPageLink,
      telegramLink: object?.contacts?.telegramLink,
      viberLink: object?.contacts?.viberLink,
      whatsAppLink: object?.contacts?.whatsAppLink,
      id: addLeadingZeros(object?.contacts?.id ?? object?.id),
    },
  };
};

export const getInitialFields = object => {
  const prevFields = mapCompetitionToFields(object);

  return {
    ...INITIAL_COMPETITION_FIELDS,
    attachments: prevFields?.attachments,
    gallery: prevFields?.gallery,
    schemas: prevFields?.schemas,
    protocols: prevFields?.protocols,
    contacts: {
      ...INITIAL_COMPETITION_FIELDS?.contacts,
      id: addLeadingZeros(object?.contacts?.id ?? object?.id),
    },
  };
};
