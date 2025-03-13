import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';

import { createCustomRates } from '../../../../../../../actions/location';
import { LoaderComponent } from '../../../../../../../components';
import { StyledInput } from '../../../../../../../components/styled-input';
import { TypesIcon } from '../../../../../../../types/TypesIcon';
import { Button, Dropdown, Icon, Modal } from '../../../../../../shared';
import { CheckboxField } from '../../../../../../shared/checkbox-field';
import { px } from '../../../../../../utils';
import { useProfile } from '../../../../../hooks';

export const AddTariff = ({ options, price, onChange, onClose, ...props }) => {
  const dispatch = useDispatch();
  const [tariffName, setTariffName] = useState('');
  const [checked, setChecked] = useState(true);
  const [checkedNight, setCheckedNight] = useState(true);
  const [checkedDay, setCheckedDay] = useState(true);
  const [array, setArray] = useState(['DAY', 'NIGHT', 'TWHOUR']);
  const [isLoading, setIsLoading] = useState(false);
  const {
    data: { locations, selectedLocationId },
    updateFunction: updateProfile,
  } = useProfile();

  const [loc, setLoc] = useState(selectedLocationId);

  useEffect(() => {
    const newArr = [];
    if (checkedDay) newArr.push('DAY');
    if (checkedNight) newArr.push('NIGHT');
    if (checked) newArr.push('TWHOUR');
    setArray(newArr);
  }, [checked, checkedNight, checkedDay]);

  return (
    <Modal {...props}>
      {isLoading && <LoaderComponent />}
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
                items={locations
                  ?.filter(location => location.type === 'FISHING')
                  ?.map(({ name: label, id: value }) => ({ label, value }))}
                // eslint-disable-next-line unicorn/consistent-destructuring
                value={loc}
                onChange={id => {
                  setLoc(locations?.find(i => i?.id === id)?.id);
                }}
              />
              <div
                style={{
                  paddingTop: px(10),
                  gap: px(10),
                  paddingBottom: px(80),
                }}
                className="flex flex-wrap"
              >
                <StyledInput
                  value={tariffName}
                  title="Название тарифа"
                  placeholder="(не более 20 знаков)"
                  onChange={e => setTariffName(e.target.value)}
                  isMarginBottom
                  maxLength={20}
                />
                <div className="w-full">
                  <p
                    style={{
                      fontSize: px(20),
                      lineHeight: px(27),
                      fontWeight: 400,
                      marginBottom: px(22),
                    }}
                  >
                    Тарифы. Периоды
                  </p>
                  <div className="flex justify-between" style={{ marginBottom: px(20) }}>
                    <p style={{ fontWeight: 400 }}>День</p>
                    <CheckboxField
                      style={{ height: px(25), width: px(25) }}
                      checked={checkedDay}
                      onChange={prev => setCheckedDay(!prev)}
                    />
                  </div>
                  <div className="flex justify-between" style={{ marginBottom: px(20) }}>
                    <p style={{ fontWeight: 400 }}>Сутки</p>
                    <CheckboxField
                      style={{ height: px(25), width: px(25) }}
                      checked={checked}
                      onChange={prev => setChecked(!prev)}
                    />
                  </div>
                  <div className="flex justify-between" style={{ marginBottom: px(20) }}>
                    <p style={{ fontWeight: 400 }}>Ночь</p>
                    <CheckboxField
                      style={{ height: px(25), width: px(25) }}
                      checked={checkedNight}
                      onChange={prev => setCheckedNight(!prev)}
                    />
                  </div>
                </div>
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
                    disabled={(!checked && !checkedDay && !checkedNight) || tariffName === ''}
                    onClick={async () => {
                      setIsLoading(true);
                      await dispatch(
                        createCustomRates({
                          locationId: loc,
                          name: tariffName,
                          types: array,
                        }),
                      );
                      updateProfile();

                      setIsLoading(false);
                      onChange();
                      onClose();
                    }}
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
