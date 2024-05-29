/* eslint-disable no-lonely-if */
/* eslint-disable no-unused-expressions */
import React, { useMemo, useState } from 'react';
import { useDispatch } from 'react-redux';

import { createGroup } from '../../../../../../../actions/allow-group/thunks';
import { createDiscountGroup } from '../../../../../../../actions/section-discount/thunks';
import { createSectionGroup } from '../../../../../../../actions/section-group/thunks/create-group';
import { createPromotionGroup } from '../../../../../../../actions/section-promotion';
import { CustomAlert, SectorModal } from '../../../../../../../components';
import { TypesIcon } from '../../../../../../../types/TypesIcon';
import { Button, CircleButton, Dropdown, Icon, Modal, ScrollButtonsContainer } from '../../../../../../shared';
import { px } from '../../../../../../utils';
import { useProfile } from '../../../../../hooks';

export const AddTariff = ({ options, price, onChange, onClose, ...props }) => {
  const dispatch = useDispatch();
  const [selectedItems, setSelectedItems] = useState([]);
  const [selectedAll, setSelectedAll] = useState(false);
  const [hideIfInAGroup, setHideIfInAGroup] = useState(false);
  const [alert, setAlert] = useState(false);
  const [disabledButtonSubmit, setDisabledButtonSubmit] = useState(false);
  const {
    data: { locations, selectedLocationId },
    setData: setProfile,
    updateFunction: updateProfile,
  } = useProfile();

  const selectedLocation = useMemo(
    () => locations?.find(location => location.id === selectedLocationId) || locations[0],
    [locations, selectedLocationId, useProfile],
  );

  return (
    <Modal {...props}>
      <div className="fixed left-0 top-0 z-50 h-[100%] w-full overflow-y-auto bg-white">
        <div>
          <div
            className="home-add-popup-container"
            style={{ position: 'relative', height: px(60) }}
          >
            <div className="home-add-popup-container-overflow" style={{ height: px(60) }}>
              <div className="home-add-popup-content">
                <p
                  className="absolute w-full text-center"
                  style={{ top: px(21), lineHeight: px(27) }}
                >
                  Рыбалка
                </p>
                <div
                  className="search-menu-item-preferences-close"
                  onClick={() => onClose()}
                  aria-hidden
                >
                  <Icon type={TypesIcon.CLOSE} width={px(17)} height={px(17)} viewBox="0 0 17 17" />
                </div>
              </div>
            </div>
          </div>
          <div
            style={{
              maxWidth: '768px',
              paddingTop: px(10),
              overflowY: 'auto',
              minHeight: px(568),
              margin: '0 auto',
            }}
          >
            <div
              style={{
                paddingTop: px(20),
                paddingBottom: px(18),
              }}
            >
              <p
                style={{
                  fontSize: px(32),
                  lineHeight: px(43),
                }}
                className="text-center"
              >
                Создать тариф
              </p>
            </div>
            <div
              style={{
                paddingLeft: px(15),
                paddingRight: px(15),
              }}
            >
              <Dropdown
                items={locations?.map(({ name: label, id: value }) => ({ label, value }))}
                // eslint-disable-next-line unicorn/consistent-destructuring
                value={selectedLocation?.id}
                onChange={id => {
                  setProfile({ selectedLocationId: locations?.find(i => i?.id === id)?.id });
                }}
              />
              <div
                style={{
                  paddingTop: px(20),
                  gap: px(10),
                  paddingBottom: px(80),
                }}
                className="flex flex-wrap"
              >
                <div
                  style={{
                    marginRight: px(0),
                    marginBottom: px(80),
                  }}
                  className="w-full"
                >
                  <Button
                    className="w-full border-[1px] border-solid border-[#dddddd]"
                    marginTop={10}
                    height={60}
                    borderRadius={0}
                  >
                    Создать
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default AddTariff;
