import { addAchievement } from '../../../../../../actions/achievement';
import {
  getProfile,
  profilePassport,
  profileSocials,
  updateProfile as updateProfileAction,
} from '../../../../../../actions/profile';
import { addRecommendation, deleteRecommendation } from '../../../../../../actions/recommendation';
import { getProfile as getProfileApi } from '../../../../../../api/profile';
import emptyImage from '../../../../../shared/image-loader-modal/images/empty.png';
import { urlToBlob } from '../../../../../utils/blob';

export const updateProfile = async (dispatch, fields) => {
  try {
    const { data: profile } = await getProfileApi();

    const formData = new FormData();
    formData.append('passportNumber', fields?.passportDetails?.passportNumber);
    formData.append('issuedBy', fields?.passportDetails?.issuedBy);
    formData.append('divisionCode', fields?.passportDetails?.divisionCode);
    formData.append('issueDate', fields?.passportDetails?.issueDate);
    formData.append('file', await urlToBlob(fields?.passportDetails?.image ?? emptyImage));

    const achivmentData = new FormData();
    achivmentData.append('club', fields?.sportAchivments?.club);
    achivmentData.append('team', fields?.sportAchivments?.team);
    achivmentData.append('file', await urlToBlob(fields?.sportAchivments?.image ?? emptyImage));

    await dispatch(
      updateProfileAction({
        name: fields?.name,
        surname: fields?.surname,
        phone: fields?.phone,
        // email: fields?.email,
        country: fields?.country,
        town: fields?.town,
      }),
    );
    await dispatch(profilePassport(formData));

    if (profile?.recommends?.length) {
      await Promise.all(
        profile?.recommends?.map?.(({ id }) => dispatch(deleteRecommendation({ id }))),
      );
    }

    if (fields?.recommends?.[0])
      await dispatch(
        addRecommendation({
          recommendedId: Number.parseInt(fields?.recommends?.[0], 10),
        }),
      );

    if (fields?.recommends?.[1])
      await dispatch(
        addRecommendation({
          recommendedId: Number.parseInt(fields?.recommends?.[1], 10),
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
      }),
    );

    await dispatch(addAchievement(achivmentData));
    await dispatch(getProfile());
  } catch {
    console.log('error');
  }
};
