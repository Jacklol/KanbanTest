import React, { useEffect, useState } from 'react';

// eslint-disable-next-line import/no-cycle
import { Sector } from '../../../../../../../components';
import { px } from '../../../../../../utils';
import { useUserProfile } from '../../../../../hooks';
import { PriceSettings } from '../price-settings';

export const PriceGroup = ({ data, sectors, type }) => {
  const {
    data: { priceGroup, selectedSector },
    setData: setUserProfile,
    updateFunction: updateUserProfile,
  } = useUserProfile();

  const setPriceGroup = fields =>
    setUserProfile({
      priceGroup: {
        ...priceGroup,
        ...fields,
      },
    });

  const setSelectedSector = item =>
    item === selectedSector
      ? setUserProfile({ selectedSector: undefined })
      : setUserProfile({ selectedSector: item });

  const [hide, setHide] = useState(false);

  useEffect(() => {
    if (priceGroup[0]?.sectionGroupId !== data.id) setHide(false);
  }, [priceGroup]);

  console.log(priceGroup);

  return (
    <section className="container">
      <div>
        <p style={{ fontSize: px(32), lineHeight: px(32), marginBottom: px(10) }}>
          {data?.groupNumber}
        </p>
      </div>
      <div className="flex flex-wrap" style={{ gap: px(10), marginBottom: px(19) }}>
        {sectors?.map(item => (
          <Sector
            onClick={() => setSelectedSector(item.id)}
            key={item?.id}
            sectorNumber={item?.number}
            discount={item?.discount}
            type={item}
            price={item?.price}
            active={selectedSector === item?.id}
          />
        ))}
      </div>

      <div>
        <div className="flex items-center justify-between">
          <p style={{ fontSize: px(32), lineHeight: px(32) }}>Тарифы</p>
          <div>
            <button
              type="button"
              className="font-normal"
              onClick={async () => {
                await updateUserProfile();
                setHide(!hide);
                setPriceGroup(data.prices);
              }}
              style={{
                fontSize: px(15),
                lineHeight: px(20),
                color: '#0A84FE',
                cursor: 'pointer',
              }}
            >
              {priceGroup[0]?.sectionGroupId === data.id && hide ? 'скрыть' : 'показать'}
            </button>
          </div>
        </div>
        <p
          style={{ width: px(260), fontSize: px(15), lineHeight: px(20), marginBottom: px(19) }}
          className="font-normal"
        >
          Выберите периоды. Установите цены и условия:
        </p>

        {priceGroup[0]?.sectionGroupId === data.id && hide && <PriceSettings type={type} />}
      </div>
      {/* <div>
        <div className="flex items-center justify-between">
          <p style={{ fontSize: px(32), lineHeight: px(32) }}>Допуск</p>
          <div>
            <button
              type="button"
              className="font-normal"
              onClick={async () => {
                await updateUserProfile();
                setHide(!hide);
                setPriceGroup(data);
              }}
              style={{
                fontSize: px(15),
                lineHeight: px(20),
                color: '#0A84FE',
                cursor: 'pointer',
              }}
            >
              {priceGroup.id === data.id && hide ? 'скрыть' : 'показать'}
            </button>
          </div>
        </div>
        <p
          style={{ width: px(260), fontSize: px(15), lineHeight: px(20), marginBottom: px(19) }}
          className="font-normal"
        >
          Выберите периоды. Установите права и условия:
        </p>

        {priceGroup.id === data.id && hide && <AccessSettings type={type} />}
      </div> */}
    </section>
  );
};

export default PriceGroup;
