import { ImgLogoHeader } from '@components/header-component/img-logo-header';
import { useNavigate } from 'react-router';

// eslint-disable-next-line import/no-unresolved
import iconUrl from '/guide.svg';
import { attachmentTypes } from '@/new-architecture/constants/types';
import { px } from '@/new-architecture/utils';
import { isFunction } from '@/new-architecture/utils/lodash-functions';

export const SearchInputResultsItem = ({
  title,
  location,
  object,
  setShowSearch,
  handler,
  sport,
  type,
}) => {
  const navigate = useNavigate();

  return (
    <div
      className="search-input-results-item-container"
      onClick={() => {
        if (isFunction(handler)) {
          handler(object.id);
          return;
        }

        if (!sport) {
          if (type === 'events') navigate(`/object/${object?.id}`);
          if (type === 'competitions') navigate(`/competition/${object?.id}`);
          if (type === 'guides') navigate(`/guide/${object?.id}`);
          if (type === 'reservations') navigate(`/guide/${object?.id}`);
          setShowSearch(false);
        }
      }}
      aria-hidden
    >
      <div className="search-input-results-item-svg shrink-0">
        {type === 'guides' ? (
          <div
            style={{
              height: px(40),
              width: px(40),
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <img style={{ height: px(24), width: px(24) }} src={`${iconUrl}`} alt="icon" />
          </div>
        ) : (
          <ImgLogoHeader
            activeType="object"
            eventSelectorData={object}
            logo={
              object?.EventAttachment?.find(item => item?.type === attachmentTypes.LOGO)
                ?.imageUrl ||
              object?.competition_attachments?.find(item => item?.type === attachmentTypes.LOGO)
                ?.url ||
              object?.attachments?.find(item => item?.type === attachmentTypes.LOGO)?.url
            }
          />
        )}
      </div>
      <div className="search-input-results-item-content">
        <h3 className="line-clamp-1">{title}</h3>
        <p className="line-clamp-1">{`${location?.district ? `${location?.district}, ` : ''}${
          location?.town ? `${location?.town}, ` : ''
        }${location?.street || ''}`}</p>
      </div>
    </div>
  );
};

export default SearchInputResultsItem;
