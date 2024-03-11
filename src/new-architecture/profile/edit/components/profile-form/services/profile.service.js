import { addAchievement } from '../../../../../../actions/achievement';
import {
  getProfile,
  profilePassport,
  profileSocials,
  updateProfile as updateProfileAction,
} from '../../../../../../actions/profile';
import { addRecommendation, deleteRecommendation, updateRecommendation } from '../../../../../../actions/recommendation';
import { deleteImage } from '../../../../../../api/image';
import { getProfile as getProfileApi } from '../../../../../../api/profile';
import { urlToBlob } from '../../../../../utils/blob';

export const updateProfile = async (dispatch, fields, id) => {
  console.log(id);
  try {
    const { data: profile } = await getProfileApi();

    if (profile?.passportDetails?.image?.id) {
      await deleteImage({ id: profile?.passportDetails?.image?.id });
    }

    if (profile?.sportAchivments?.image?.id) {
      await deleteImage({ id: profile?.sportAchivments?.image?.id });
    }

    const formData = new FormData();
    formData.append('passportNumber', fields?.passportDetails?.passportNumber);
    formData.append('issuedBy', fields?.passportDetails?.issuedBy);
    formData.append('divisionCode', fields?.passportDetails?.divisionCode);
    formData.append('issueDate', fields?.passportDetails?.issueDate);
    if (fields?.passportDetails?.image)
      formData.append('file', await urlToBlob(fields?.passportDetails?.image));

    const achivmentData = new FormData();
    achivmentData.append('club', fields?.sportAchivments?.club);
    achivmentData.append('team', fields?.sportAchivments?.team);
    if (fields?.sportAchivments?.image)
      achivmentData.append('file', await urlToBlob(fields?.sportAchivments?.image));

    await dispatch(
      updateProfileAction({
        name: fields?.name,
        surname: fields?.surname,
        // phone: fields?.phone,
        // email: fields?.email,
        country: fields?.country,
        town: fields?.town,
        id: id || profile?.id,
      }),
    );

    await dispatch(
      updateProfileAction({
        phone: fields?.phone,
        id: id || profile?.id,
      }),
    );
    await dispatch(profilePassport({ data: formData, id: id || profile?.id }));

    if (profile?.recommends?.length) {
      await Promise.all(
        profile?.recommends?.map?.(({ id }) => dispatch(deleteRecommendation({ id }))),
      );
    }

    if (fields?.recommends?.[0])
      await dispatch(
        addRecommendation({
          data: {
            recommendedId: Number.parseInt(fields?.recommends?.[0], 10),
          },
          id: id || profile?.id,
        }),
      );

    if (fields?.recommends?.[1])
      await dispatch(
        addRecommendation({
          data: {
            recommendedId: Number.parseInt(fields?.recommends?.[1], 10),
          },
          id: id || profile?.id,
        }),
      );

    await dispatch(
      profileSocials({
        whatsappLink: fields?.socials?.whatsupLink,
        whatsappLinkVisible: fields?.socials?.whatsupLinkVisible,
        telegramLink: fields?.socials?.telegramLink,
        telegramLinkVisible: fields?.socials?.telegramLinkVisible,
        viberLink: fields?.socials?.viberLink,
        viberLinkVisible: fields?.socials?.viberLinkVisible,
        id: id || profile?.id,
      }),
    );

    await dispatch(addAchievement({ data: achivmentData, id: id || profile?.id }));
    await dispatch(getProfile());
  } catch {
    console.log('error');
  }
};
