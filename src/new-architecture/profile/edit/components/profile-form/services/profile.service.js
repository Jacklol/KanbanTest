/* eslint-disable unicorn/no-array-for-each */
/* eslint-disable no-await-in-loop */
/* eslint-disable no-restricted-syntax */
import { getProfile } from '../../../../../../actions/profile';
import { addAchievement as addAchievementApi } from '../../../../../../api/achievement';
import { addDeparture as addDepartureApi } from '../../../../../../api/departure';
import { addDocument as addDocumentApi } from '../../../../../../api/document';
import { deleteImage } from '../../../../../../api/image';
import {
  getProfile as getProfileApi,
  getProfileById as getProfileIdApi,
  profilePassport as profilePassportApi,
  profileSocials as profileSocualsApi,
  updateProfile as updateProfileApi,
} from '../../../../../../api/profile';
import {
  addRecommendation as addRecommendationApi,
  deleteRecommendation as deleteRecommendationApi,
} from '../../../../../../api/recommendation';
import { urlToBlob } from '../../../../../utils/blob';

const removeImages = async profile => {
  if (profile?.passportDetails?.image?.id) {
    await deleteImage({ id: profile.passportDetails.image.id });
  }
  if (profile?.sportAchivments?.image?.id) {
    await deleteImage({ id: profile.sportAchivments.image.id });
  }
  if (profile?.departure?.id && profile?.departure?.images?.length) {
    await Promise.all(profile.departure.images.map(image => deleteImage({ id: image.id })));
  }
  if (profile?.documents?.id && profile?.documents?.images?.length) {
    await Promise.all(profile.documents.images.map(image => deleteImage({ id: image.id })));
  }
};

const removeRecommendations = async profile => {
  if (profile?.recommends?.length) {
    await Promise.all(profile.recommends.map(rec => deleteRecommendationApi({ id: rec.id })));
  }
};

const updateDocuments = async (profile, documents) => {
  if (documents?.length) {
    const formData = new FormData();
    await Promise.all(
      documents.map(async (file, index) => {
        formData.append('files', await urlToBlob(file.src, index));
      }),
    );
    await addDocumentApi({ data: formData, id: profile.id });
  }
};

const updateDepartures = async (profile, departures) => {
  if (departures?.length) {
    const formData = new FormData();
    await Promise.all(
      departures.map(async (file, index) => {
        formData.append('files', await urlToBlob(file.src, index));
      }),
    );
    await addDepartureApi({ data: formData, id: profile.id });
  }
};

const updatePassportData = async (profile, passportDetails) => {
  const passportData = new FormData();
  passportData.append('passportNumber', passportDetails?.passportNumber);
  passportData.append('issuedBy', passportDetails?.issuedBy);
  passportData.append('divisionCode', passportDetails?.divisionCode);
  passportData.append('issueDate', passportDetails?.issueDate);
  if (passportDetails?.image) {
    passportData.append('file', await urlToBlob(passportDetails.image));
  }
  await profilePassportApi({ data: passportData, id: profile.id });
};

const updateAchievementData = async (profile, sportAchivments) => {
  const achievementData = new FormData();
  achievementData.append('club', sportAchivments?.club);
  achievementData.append('team', sportAchivments?.team);
  if (sportAchivments?.image) {
    achievementData.append('file', await urlToBlob(sportAchivments.image));
  }
  await addAchievementApi({ data: achievementData, id: profile.id });
};

const updateRecommendations = async (profile, recommends, id) => {
  if (recommends?.[0]) {
    await addRecommendationApi({
      data: { recommendedId: Number.parseInt(recommends[0], 10) },
      id: id || profile.id,
    });
  }
  if (recommends?.[1]) {
    await addRecommendationApi({
      data: { recommendedId: Number.parseInt(recommends[1], 10) },
      id: id || profile.id,
    });
  }
};

const updateProfileSocials = async (profile, socials) => {
  await profileSocualsApi({
    whatsappLink: socials?.whatsupLink,
    whatsappLinkVisible: socials?.whatsupLinkVisible,
    telegramLink: socials?.telegramLink,
    telegramLinkVisible: socials?.telegramLinkVisible,
    viberLink: socials?.viberLink,
    viberLinkVisible: socials?.viberLinkVisible,
    id: profile.id,
  });
};

const updateProfileData = async (profile, fields) => {
  await updateProfileApi({
    name: fields?.name,
    surname: fields?.surname,
    country: fields?.country,
    town: fields?.town,
    id: profile.id,
  });
  await updateProfileApi({
    phone: fields?.phone,
    id: profile.id,
  });
};

const handlePassportDetails = async (fields, setFields) => {
  const { data: defaultProfile } = await getProfileApi();
  const { passportDetails: oldPassportDetails, id } = defaultProfile;
  const { passportDetails: newPassportDetails } = fields;

  if (oldPassportDetails.image && !newPassportDetails.image) {
    await deleteImage({ id: oldPassportDetails.image.id });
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

  setFields({ ...fields, imageId: response.data?.image.id });
};

const handleDocumentsImage = async ({ fields }) => {
  const { data: defaultProfile } = await getProfileApi();
  const {
    documents: { images: newDocumentsImages = [] },
  } = fields;
  const {
    documents: { images: oldDocumentsImages = [] },
    id,
  } = defaultProfile;

  const oldMap = new Map();
  oldDocumentsImages.forEach(image => {
    oldMap.set(image.id, image);
  });

  const imagesToAdd = [];
  const imagesToUpdate = [];
  const imagesToDelete = [];

  // Определяем изображения для добавления и обновления
  newDocumentsImages.forEach(newImage => {
    if (newImage.id && oldMap.has(newImage.id)) {
      const oldImage = oldMap.get(newImage.id);
      if (newImage.src !== oldImage.src) {
        imagesToUpdate.push({ old: oldImage, new: newImage });
      }
    } else {
      imagesToAdd.push(newImage);
    }
  });

  // Определяем изображения для удаления
  oldDocumentsImages.forEach(oldImage => {
    const exists = newDocumentsImages.some(newImage => newImage.id === oldImage.id);
    if (!exists) {
      imagesToDelete.push(oldImage);
    }
  });

  // Обработка удаления
  for (const image of imagesToDelete) {
    try {
      await deleteImage({ id: image.id });
    } catch (error) {
      console.error('Ошибка при удалении прикрепления:', error);
    }
  }

  // Обработка обновления: удаляем старое изображение и добавляем новое
  for (const { old, new: newImage } of imagesToUpdate) {
    try {
      await deleteImage({ id: old.id });
      const formData = new FormData();
      formData.append('file', await urlToBlob(newImage.src));
      formData.append('eventId', id);
      formData.append(
        'type',
        newImage?.type || (newImage.key && newImage.key.toUpperCase()) || 'DOCUMENT',
      );
      await addDocumentApi({ data: formData, id });
    } catch (error) {
      console.error('Ошибка при обновлении прикрепления:', error);
    }
  }

  // Обработка добавления
  for (const image of imagesToAdd) {
    if (image?.src) {
      try {
        const formData = new FormData();
        formData.append('file', await urlToBlob(image.src));
        formData.append('eventId', id);
        formData.append(
          'type',
          image?.type || (image.key && image.key.toUpperCase()) || 'DOCUMENT',
        );
        await addDocumentApi({ data: formData, id });
      } catch (error) {
        console.error('Ошибка при добавлении прикрепления:', error);
      }
    }
  }
};

export const updateProfile = async (dispatch, fields, id) => {
  try {
    const { data: profile } = id ? await getProfileIdApi({ id }) : await getProfileApi();
    handleImages();
    await removeImages(profile);
    await removeRecommendations(profile);
    await updateDocuments(profile, fields?.documents);
    await updateDepartures(profile, fields?.departures);
    await updatePassportData(profile, fields?.passportDetails);
    await updateAchievementData(profile, fields?.sportAchivments);
    await updateRecommendations(profile, fields?.recommends, id);
    await updateProfileSocials(profile, fields?.socials);
    await updateProfileData(profile, fields);
    await dispatch(getProfile());
  } catch {
    console.error('error');
  }
};

export { handlePassportDetails };
