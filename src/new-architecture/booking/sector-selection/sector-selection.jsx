import React from 'react';
import { useNavigate } from 'react-router';
import { Link } from 'react-router-dom';

import TypesIcon from '../../../types/TypesIcon';
import { Icon } from '../../shared';
import { DraggableModal } from '../../shared/modal';
import { px } from '../../utils';
import { useBooking } from '../hooks';
import { Header } from '../shared/header';

export const SectorSelection = () => {
  const {
    setData: setBooking,
    data: { locations, object, selectedLocationId },
  } = useBooking();
  const navigate = useNavigate();

  console.log(123);
  return (
    <main>
      <DraggableModal onClose={navigate(`/booking/${object?.id}/filter`)}>
        <div>
          <Header
            showHeaderTitle
            showLeftBackButton={false}
            showCrossButton={false}
            rightChildElement={false}
            backHandler={() => {
              navigate(`/booking/${object?.id}/filter`);
            }}
          />
          <div>
            <button type="button">
              <Icon
                type={TypesIcon.BIGFISH}
                viewBox="0 0 50.226 22.966"
                width={px(50.226)}
                height={px(22.966)}
              />
            </button>
            <button type="button">
              <Icon
                type={TypesIcon.BIGFISH}
                viewBox="0 0 50.226 22.966"
                width={px(50.226)}
                height={px(22.966)}
              />
            </button>
            <button type="button">
              <Icon
                type={TypesIcon.BIGFISH}
                viewBox="0 0 50.226 22.966"
                width={px(50.226)}
                height={px(22.966)}
              />
            </button>
            <Link
              onClick={() => {
                setBooking({
                  selectedLocationId: 692,
                  selectedAllowanceSectionGroups: 43,
                });
              }}
              style={{
                display: 'inline-block',
                fontSize: px(15),
                color: '#0A84FE',
                fontWeight: 400,
                lineHeight: px(18),
                padding: px(10),
                borderWidth: px(1),
                borderColor: 'blue',
                marginBottom: px(2),
              }}
              to={`/booking/${object?.id}/access-reservation`}
            >
              <Icon
                type={TypesIcon.BIGFISH}
                viewBox="0 0 50.226 22.966"
                width={px(50.226)}
                height={px(22.966)}
              />
            </Link>
            <button type="button">
              <Icon
                type={TypesIcon.BIGFISH}
                viewBox="0 0 50.226 22.966"
                width={px(50.226)}
                height={px(22.966)}
              />
            </button>
          </div>
          <div>
            123<div>SectorSelection</div>
          </div>
        </div>
      </DraggableModal>
    </main>
  );
};
export default SectorSelection;
