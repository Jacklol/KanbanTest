import { px } from '@constants/Px';
import TypesIcon from '@types/TypesIcon';
import { useNavigate } from 'react-router';

import { Icon } from '@/new-architecture/shared';
import ObjectOwnerSearchResultItem from '@/new-architecture/shared/object-search-for-owner-modal/components/search-result-item';
import { isFunction } from '@/new-architecture/utils/lodash-functions';

export const SearchInputResultsItemSport = ({ title, object, handler, setShowSearch, sport }) => {
  const navigate = useNavigate();
  const { id } = object || {};

  const handleClick = () => {
    if (isFunction(handler)) {
      handler(object.id);
      return;
    }

    if (!sport) {
      navigate(`/competition/${object?.id}`);
      setShowSearch(false);
    }
  };

  return (
    <ObjectOwnerSearchResultItem
      key={id}
      title={`ID: ${id}`}
      subtitle={title}
      style={{ paddingLeft: px(15), paddingRight: px(15) }}
      Icon={
        <Icon
          type={TypesIcon.TOURNAMENT}
          viewBox="0 0 24 22.85"
          width={px(24)}
          height={px(22.85)}
        />
      }
      onClick={handleClick}
    />
  );
};

export default SearchInputResultsItemSport;
