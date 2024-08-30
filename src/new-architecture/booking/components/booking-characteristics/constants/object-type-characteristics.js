import {
  ObjectTypeFishingLocalization,
  ObjectTypeRestLocalization,
} from '@/new-architecture/constants/booking-characteristics-localization/object-type';

export const OBJECT_TYPE_FISHING_CHARACTERISTICS = [
  { label: ObjectTypeFishingLocalization.OPENED, key: 'opened' },
  { label: ObjectTypeFishingLocalization.CLOSED, key: 'closed' },
];

export const OBJECT_TYPE_REST_CHARACTERISTICS = [
  { label: ObjectTypeRestLocalization.OPENED, key: 'opened' },
  { label: ObjectTypeRestLocalization.CLOSED, key: 'closed' },
  { label: ObjectTypeRestLocalization.RUSSIAN, key: 'russian' },
  { label: ObjectTypeRestLocalization.FIN, key: 'fin' },
  { label: ObjectTypeRestLocalization.TURKEY, key: 'turkey' },
  { label: ObjectTypeRestLocalization.JAPAN, key: 'japen' },
  { label: ObjectTypeRestLocalization.FITO, key: 'fito' },
  { label: ObjectTypeRestLocalization.ROME, key: 'rome' },
];
