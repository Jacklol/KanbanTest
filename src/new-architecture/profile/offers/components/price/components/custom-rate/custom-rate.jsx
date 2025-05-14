import React, { useMemo, useState } from 'react';
import { useDispatch } from 'react-redux';

import { deleteCustomRates } from '../../../../../../../actions/location';
import { updatePrice } from '../../../../../../../actions/section-price';
import { CustomAlert, LoaderComponent } from '../../../../../../../components';
import { PickerInput } from '../../../../../../shared';
import { px } from '../../../../../../utils';
import { useProfile } from '../../../../../hooks';

export const CustomRate = ({ customRate, index }) => {
  const dispatch = useDispatch();
  const [showPicker, setShowPicker] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    data: { locations, selectedLocationId, currentPriceGroup },
    setData: setProfile,
    updateFunction: updateProfile,
  } = useProfile();

  const locationCustomRates = useMemo(
    () =>
      locations?.find(location => location.id === selectedLocationId)?.customRates ||
      locations?.[0]?.customRates,
    [locations, selectedLocationId],
  );

  const { customRates } = currentPriceGroup || {};

  const dispatchCurrentPriceGroup = priceGroup => {
    const { periodStart, periodEnd, checkoutTimeLimit, cost, id } = priceGroup;
    const data = {
      ...priceGroup,
      periodStart: periodStart || '00:00',
      periodEnd: periodEnd || '00:00',
      checkoutTimeLimit: checkoutTimeLimit || '1 час',
      cost: cost === null ? '0' : cost,
    };

    dispatch(updatePrice({ data, id }));
  };

  const handleUpdateCurrentPriceGroup = updatedGroup => {
    dispatchCurrentPriceGroup(updatedGroup);
    const isNewCustomRate =
      updatedGroup.customRates?.[index]?.value === 0 ||
      updatedGroup.customRates?.[index]?.value === '';
    setProfile({
      currentPriceGroup: updatedGroup,
      ...(isNewCustomRate && { newCustomRates: updatedGroup.customRates }),
    });
  };

  const updateCustomRate = newFields => {
    const currentRate = customRates?.[index] || {};

    const updatedRate = {
      customRateId: customRate.id,
      name: customRate.name,
      value: currentRate.value,
      checked: currentRate.checked,
      ...newFields,
    };
    const updatedCustomRates = [
      ...customRates.slice(0, index),
      updatedRate,
      ...customRates.slice(index + 1),
    ];
    handleUpdateCurrentPriceGroup({ ...currentPriceGroup, customRates: updatedCustomRates });
  };

  const handleToggleCheck = () => {
    const currentRate = customRates?.[index];
    if (currentRate?.value !== 0 && currentRate?.value !== '') {
      updateCustomRate({ checked: !currentRate.checked });
    }
  };

  const handleValueChange = value => {
    updateCustomRate({ value: value ?? '0' });
  };

  const handleDelete = async () => {
    setIsLoading(true);
    const ratesToDelete = locationCustomRates.filter(item => item.name === customRate.name);
    await Promise.all(ratesToDelete.map(item => dispatch(deleteCustomRates({ id: item.id }))));
    const updatedCustomRates = currentPriceGroup.customRates.filter((_, i) => i !== index);
    console.log('updatedCustomRates', updatedCustomRates);

    handleUpdateCurrentPriceGroup({ ...currentPriceGroup, customRates: updatedCustomRates });
    await updateProfile();
    setIsLoading(false);
    setShowAlert(false);
  };

  return (
    <>
      {isLoading && <LoaderComponent />}
      <div className="flex">
        <div className="flex w-full items-center justify-between">
          <div
            style={{
              width: px(169),
              fontSize: px(15),
              lineHeight: px(20),
            }}
            className="font-normal hover:text-[#0a84fe]"
          >
            <span aria-hidden onClick={() => setShowAlert(true)}>
              {customRate?.name}
            </span>
          </div>
          <div
            style={{
              width: px(121),
            }}
            className="flex items-center justify-between"
          >
            <div
              aria-hidden
              onClick={handleToggleCheck}
              className={`cursor-pointer ${
                customRates?.[index]?.checked
                  ? 'bg-[#0a84fe]'
                  : 'border-[1px] border-solid border-[#000] bg-white'
              }`}
              style={{
                width: px(17),
                height: px(17),
              }}
            />
            <div
              onClick={() => setShowPicker(true)}
              onKeyDown={() => setShowPicker(true)}
              style={{
                fontSize: px(20),
                lineHeight: px(26),
                color: customRates?.[index]?.value ? '#0a84fe' : 'black',
              }}
              className="font-normal"
            >
              {customRates?.[index]?.value || '0'}
            </div>
          </div>
        </div>
        <PickerInput
          singleItem
          title="Стоимость. Цена"
          show={showPicker}
          onClose={() => setShowPicker(false)}
          onClick={handleValueChange}
          value={customRates?.[index]?.value ?? '0'}
          button
          isLine
        />
      </div>
      {showAlert && (
        <CustomAlert
          onClickButtonSubmit={handleDelete}
          onClickButtonClose={() => setShowAlert(false)}
          title={`Удалить тариф ${customRate.name}?`}
          buttonLeftText="Отмена"
          buttonRightText="Да"
          paddingLeftRight={px(50)}
        />
      )}
    </>
  );
};

export default CustomRate;
