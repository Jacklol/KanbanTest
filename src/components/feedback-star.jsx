import { Icon } from '@/new-architecture/shared';

import { px } from '../constants/Px';
import { TypesIcon } from '../types/TypesIcon';

export const FeedbackStar = ({
  estimate,
  setEstimate,
  createObjectFeedback,
  objectKey,
  starId,
  selectedStar,
  setSelectedStar,
  objectFeedback,
  feedbackEstimate,
}) => {
  const feedbackRound = categoryName => {
    let sum = 0;
    feedbackEstimate?.map(item => {
      sum += item[categoryName];
    });
    return Math.round(sum / feedbackEstimate?.length);
  };

  const appEstimate = () => {
    if (starId === selectedStar) setSelectedStar(selectedStar => selectedStar - 1);
    else setSelectedStar(starId);
  };

  const objectEstimate = () => {
    if (starId === estimate[objectKey]) {
      setEstimate({ ...estimate, [objectKey]: starId - 1 });
    } else {
      setEstimate({ ...estimate, [objectKey]: starId });
    }
  };
  const starBg = createObjectFeedback
    ? starId <= estimate[objectKey]
      ? 'FEEDBACK_STAR_FILL'
      : 'FEEDBACK_STAR_BORDER'
    : starId <= selectedStar
      ? 'FEEDBACK_STAR_FILL'
      : 'FEEDBACK_STAR_BORDER';

  const objectFeedbackBgStar =
    objectFeedback &&
    (starId <= feedbackRound(objectKey) ? 'FEEDBACK_STAR_FILL' : 'FEEDBACK_STAR_BORDER');

  return (
    <div
      aria-hidden
      onClick={objectFeedback ? null : createObjectFeedback ? objectEstimate : appEstimate}
    >
      <Icon
        type={TypesIcon[objectFeedback ? objectFeedbackBgStar : starBg]}
        width={px(31)}
        height={px(31)}
        viewBox="0 0 31 31"
      />
    </div>
  );
};

export default FeedbackStar;
