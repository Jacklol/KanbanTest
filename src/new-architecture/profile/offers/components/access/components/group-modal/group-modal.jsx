/* eslint-disable no-lonely-if */
/* eslint-disable no-unused-expressions */
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';

import { createGroup } from '../../../../../../../actions/allow-group/thunks';
import { createSectionGroup } from '../../../../../../../actions/section-group/thunks/create-group';
import { CustomAlert, SectorModal } from '../../../../../../../components';
import { TypesIcon } from '../../../../../../../types/TypesIcon';
import { Icon, Modal, RoundedButton } from '../../../../../../shared';
import { px } from '../../../../../../utils';
import { useProfile } from '../../../../../hooks';

export const GroupModal = ({ options, price, onChange, onClose, ...props }) => {
  const dispatch = useDispatch();
  /* const [selectedOption, setSelectedOption] = useState(options[0]);

  useEffect(() => {
    if (onChange) onChange(selectedOption);
  }, [selectedOption]); */
  const [selectedItems, setSelectedItems] = useState([]);
  const [selectedAll, setSelectedAll] = useState(false);
  const [hideIfInAGroup, setHideIfInAGroup] = useState(false);
  const [alert, setAlert] = useState(false);
  const {
    data: { locations, selectedLocationId },
    updateFunction: updateProfile,
  } = useProfile();

  const handleComponentClick = item => {
    if (selectedItems.includes(item))
      setSelectedItems([
        ...selectedItems.slice(0, selectedItems.indexOf(item)),
        ...selectedItems.slice(selectedItems.indexOf(item) + 1),
      ]);
    else setSelectedItems([...selectedItems, item]);
  };

  console.log(locations);

  const handleSelectedAll = () => {
    if (selectedAll) {
      setSelectedItems([]);
      setSelectedAll(false);
    } else {
      const allId = locations
        ?.filter(item => item.id === selectedLocationId)[0]
        .sections?.map(item => item.id);
      setSelectedItems(allId);
      setSelectedAll(true);
    }
  };
  return (
    <Modal {...props}>
      <div className="fixed left-0 top-0 z-50 h-[100%] w-full overflow-y-auto bg-white">
        <SectorModal
          subTitle="Выбор"
          alternativeTitle="Рыбалка"
          dropdownTitle="Выберите сектор"
          selectedItems={selectedItems}
          handleNavigateBack={() => onClose()}
          data={
            price
              ? hideIfInAGroup
                ? locations
                    ?.filter(item => item.id === selectedLocationId)[0]
                    ?.sections.filter(section => !section?.sectionGroupId)
                : locations?.filter(item => item.id === selectedLocationId)[0]?.sections
              : hideIfInAGroup
                ? locations
                    ?.filter(item => item.id === selectedLocationId)[0]
                    ?.sections.filter(section => !section?.sectionAllowanceGroupId)
                : locations?.filter(item => item.id === selectedLocationId)[0]?.sections
          }
          handleComponentClick={handleComponentClick}
          buttonTitle="Применить"
          onClick={async () => {
            if (price) {
              await dispatch(
                createSectionGroup({ locationId: selectedLocationId, sectionIds: selectedItems }),
              );
            } else {
              if (
                selectedItems.length > 1 &&
                selectedItems.includes(
                  locations
                    ?.find(item => item.id === selectedLocationId)
                    ?.sections?.find(item => item.place.free)?.id,
                )
              ) {
                setAlert(true);
              } else {
                await dispatch(
                  createGroup({ locationId: selectedLocationId, sectionIds: selectedItems }),
                );
                await updateProfile();
                onClose();
              }
            }
          }}
        />

        <div className="bottom_overlay-buttons">
          <div
            style={{
              gap: px(10),
            }}
            className="flex"
          >
            <RoundedButton bgShadow onClick={handleSelectedAll}>
              <Icon
                type={TypesIcon.GROUP}
                viewBox="0 0 30.783 30.783"
                width={px(30.783)}
                height={px(30.783)}
              />
            </RoundedButton>
            {hideIfInAGroup ? (
              <RoundedButton bgShadow>
                <Icon
                  onClick={() => {
                    // setShow(false);
                    setHideIfInAGroup(false);
                    /* setShowSort(true); */
                  }}
                  type={TypesIcon.REMOVEALPHABET}
                  viewBox="0 0 26 41"
                  width={px(26)}
                  height={px(41)}
                />
              </RoundedButton>
            ) : (
              <RoundedButton bgShadow>
                <Icon
                  onClick={() => {
                    // setShow(false);
                    setHideIfInAGroup(true);
                    /* setShowSort(true); */
                  }}
                  type={TypesIcon.ALPHABET}
                  viewBox="0 0 8.939 40.957"
                  width={px(8.939)}
                  height={px(40.957)}
                />
              </RoundedButton>
            )}
          </div>
        </div>
      </div>
      {alert && (
        <CustomAlert
          onClickButtonSubmit={() => setAlert(false)}
          title="FREE ZONE и ЛЕД не могут состоять в группах. Только индивидуально"
          single
          buttonRightText="Ок"
        />
      )}
    </Modal>
  );
};

export default GroupModal;
