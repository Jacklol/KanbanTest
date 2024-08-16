import { ImgLogoHeader } from '@components/header-component/img-logo-header';
import { isFunction } from 'lodash';
import React from 'react';
import { useNavigate } from 'react-router';
import { attachmentTypes } from 'src/new-architecture/constants/types';

export const SearchInputResultsItem = ({
  title,
  location,
  object,
  setShowSearch,
  handler,
  sport,
}) => {
  const navigate = useNavigate();

  return (
    <div
      className="search-input-results-item-container"
      onClick={() => {
        if (!sport) setShowSearch(false);

        if (isFunction(handler)) {
          handler(object.id);
          return;
        }
        if (!sport) {
          if (object?.event_contacts) navigate(`/object/${object?.id}`);
          if (object?.competition_cabinet_contacts) navigate(`/competition/${object?.id}`);
          if (object?.guide_cabinet_contacts) navigate(`/guide/${object?.id}`);
        }
      }}
      aria-hidden
    >
      <div className="search-input-results-item-svg shrink-0">
        <ImgLogoHeader
          activeType="object"
          eventSelectorData={object}
          logo={
            object?.event_attachments?.find(item => item?.type === attachmentTypes.LOGO)
              ?.imageUrl ||
            object?.competition_attachments?.find(item => item?.type === attachmentTypes.LOGO)
              ?.url ||
            object?.guide_attachments?.find(item => item?.type === attachmentTypes.LOGO)?.url
          }
        />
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
