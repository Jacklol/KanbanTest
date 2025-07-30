/* eslint-disable unicorn/no-array-for-each */
/* eslint-disable no-await-in-loop */
/* eslint-disable no-restricted-syntax */
import isEqual from 'lodash/isEqual';

import { addAchievement as addAchievementApi } from '../../../../../../api/achievement';
import { deleteImage } from '../../../../../../api/image';
import {
  profilePassport as profilePassportApi,
  profileSocials as profileSocualsApi,
  updateProfile as updateProfileApi,
} from '../../../../../../api/profile';
import { addRecommendation as addRecommendationApi } from '../../../../../../api/recommendation';
import { urlToBlob } from '../../../../../utils/blob';

const updatePassportData = async (id, passportDetails) => {
  const passportData = new FormData();
  passportData.append('passportNumber', passportDetails?.passportNumber);
  passportData.append('issuedBy', passportDetails?.issuedBy);
  passportData.append('divisionCode', passportDetails?.divisionCode);
  passportData.append('issueDate', passportDetails?.issueDate);
  // if (passportDetails?.image) {
  //   passportData.append('file', await urlToBlob(passportDetails.image));
  // }
  await profilePassportApi({ data: passportData, id });
};

const updateAchievementData = async (id, sportAchivments) => {
  const achievementData = new FormData();
  achievementData.append('club', sportAchivments?.club);
  achievementData.append('team', sportAchivments?.team);
  // if (sportAchivments?.image) {
  //   achievementData.append('file', await urlToBlob(sportAchivments.image));
  // }
  await addAchievementApi({ data: achievementData, id });
};

const updateRecommendations = async (id, recommends) => {
  if (recommends?.[0]) {
    await addRecommendationApi({
      data: { recommendedId: Number.parseInt(recommends[0], 10) },
      id,
    });
  }
  if (recommends?.[1]) {
    await addRecommendationApi({
      data: { recommendedId: Number.parseInt(recommends[1], 10) },
      id,
    });
  }
};

const updateProfileSocials = async (id, socials) => {
  await profileSocualsApi({
    whatsappLink: socials?.whatsupLink,
    whatsappLinkVisible: socials?.whatsupLinkVisible,
    telegramLink: socials?.telegramLink,
    telegramLinkVisible: socials?.telegramLinkVisible,
    viberLink: socials?.viberLink,
    viberLinkVisible: socials?.viberLinkVisible,
    id,
  });
};

const updateProfileData = async (id, fields) => {
  await updateProfileApi({
    name: fields?.name,
    surname: fields?.surname,
    country: fields?.country,
    birthDate: fields?.birthDate,
    region: fields?.region,
    district: fields?.district,
    town: fields?.town,
    id,
  });
  await updateProfileApi({
    id,
    phone: fields?.phone,
  });
};

const handleAchievementData = async (oldField, fields, setFields, id) => {
  const { sportAchivments: oldSportAchivments } = oldField;
  const { sportAchivments: newSportAchivments } = fields;

  console.log('oldSportAchivments', oldSportAchivments);
  console.log('newSportAchivments', newSportAchivments);
  console.log(
    'oldSportAchivments?.image?.[0].src && !newSportAchivments?.image?.[0].src',
    oldSportAchivments?.image?.[0].src,
    !newSportAchivments?.image?.[0].src,
  );

  if (oldSportAchivments?.image && !newSportAchivments?.image?.[0].src) {
    await deleteImage({ id: oldSportAchivments.imageId });
    setFields(prev => ({
      ...prev,
      sportAchivments: {
        ...prev.sportAchivments,
        imageId: null,
        image: null,
      },
    }));
    return;
  }
  const achievementData = new FormData();

  achievementData.append('club', newSportAchivments?.club);
  achievementData.append('team', newSportAchivments?.team);

  if (newSportAchivments?.image?.[0].src) {
    achievementData.append('file', await urlToBlob(newSportAchivments?.image?.[0].src));
  }
  const response = await addAchievementApi({ data: achievementData, id });

  setFields(prev => ({
    ...prev,
    sportAchivments: {
      team: response.data?.team,
      club: response.data?.club,
      imageId: response.data?.image.id,
      image: `${import.meta.env.VITE_REACT_APP_STATIC_URL}${response.data?.image?.url}`,
    },
  }));
};

const handlePassportDetails = async (oldField, fields, setFields, id) => {
  const { passportDetails: oldPassportDetails } = oldField;
  const { passportDetails: newPassportDetails } = fields;

  if (oldPassportDetails.image && !newPassportDetails.image) {
    await deleteImage({ id: oldPassportDetails.imageId });
    setFields(prev => ({
      ...prev,
      passportDetails: {
        ...prev.passportDetails,
        imageId: null,
        image: null,
      },
    }));
    return;
  }
  const passportData = new FormData();

  passportData.append('passportNumber', newPassportDetails?.passportNumber);
  passportData.append('issuedBy', newPassportDetails?.issuedBy);
  passportData.append('divisionCode', newPassportDetails?.divisionCode);
  passportData.append('issueDate', newPassportDetails?.issueDate);
  if (newPassportDetails?.image) {
    passportData.append('file', await urlToBlob(newPassportDetails.image));
  }
  const response = await profilePassportApi({ data: passportData, id });

  setFields(prev => ({
    ...prev,
    passportDetails: {
      ...prev.passportDetails,
      passportNumber: response.data?.passportNumber,
      issuedBy: response.data?.issuedBy,
      divisionCode: response.data?.divisionCode,
      issueDate: response.data?.issueDate,
      imageId: response.data?.image.id,
      image: `${import.meta.env.VITE_REACT_APP_STATIC_URL}${response.data?.image?.url}`,
    },
  }));
};

export const updateProfile = async (dispatch, fields, oldFields, id) => {
  try {
    if (!isEqual(oldFields.passportDetails, fields.passportDetails)) {
      await updatePassportData(id, fields?.passportDetails);
    }
    if (!isEqual(oldFields.sportAchivments, fields.sportAchivments)) {
      await updateAchievementData(id, fields?.sportAchivments);
    }
    if (!isEqual(oldFields.recommends, fields.recommends)) {
      await updateRecommendations(id, fields?.recommends);
    }
    if (!isEqual(oldFields.socials, fields.socials)) {
      await updateProfileSocials(id, fields?.socials);
    }

    if (!isEqual(oldFields, fields)) await updateProfileData(id, fields);
  } catch {
    console.error('error');
  }
};

export { handleAchievementData, handlePassportDetails };
