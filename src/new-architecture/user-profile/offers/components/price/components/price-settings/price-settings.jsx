/* eslint-disable no-shadow */
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';

import { updateGroup } from '../../../../../../../actions/allow-group/thunks';
import {
  AccessSettingsTime,
  Checkbox,
  TarifCard,
  TarifInfo,
} from '../../../../../../../components';
import { hoursNumber, interestData } from '../../../../../../../constants/Component/date-picker';
import { Picker } from '../../../../../../shared';
import { CheckboxFieldGroup } from '../../../../../../shared/checkbox-field-group';
import { px } from '../../../../../../utils';
// eslint-disable-next-line import/no-cycle
import { useUserProfile } from '../../../../../hooks';
import { AccessSettingsPeriod } from '../access-settings-period';
import Period from '../../../../../../../components/period';
import { PriceRate } from '../price-rate';

export const PriceSettings = ({ type }) => {
  const [priceRate, setPriceRate] = useState();

  const {
    data: { priceGroup, currentPriceGroup },
    setData: setUserProfile,
    updateFunction: updateUserProfile,
  } = useUserProfile();

  const setCurrentPriceGroup = fields =>
    setUserProfile({
      currentPriceGroup: {
        ...currentPriceGroup,
        ...fields,
      },
    });

  return (
    <div>
      {priceGroup && (
        <PriceRate
          priceInfo={priceGroup.find(item => item.type === 'DAY')}
          type="День"
          checked={priceRate === 'DAY'}
          onChange={() => {
            setPriceRate('DAY');
            setCurrentPriceGroup({ ...priceGroup.find(item => item.type === 'DAY') });
          }}
        />
      )}

      {priceGroup && (
        <PriceRate
          priceInfo={priceGroup.find(item => item.type === 'TWHOUR')}
          type="Сутки"
          checked={priceRate === 'TWHOUR'}
          onChange={() => {
            setPriceRate('TWHOUR');
            setCurrentPriceGroup({ ...priceGroup.find(item => item.type === 'TWHOUR') });
          }}
        />
      )}

      {priceGroup && (
        <PriceRate
          priceInfo={priceGroup.find(item => item.type === 'NIGHT')}
          type="Ночь"
          checked={priceRate === 'NIGHT'}
          onChange={() => {
            setPriceRate('NIGHT');
            setCurrentPriceGroup({ ...priceGroup.find(item => item.type === 'NIGHT') });
          }}
        />
      )}

      {priceGroup && (
        <PriceRate
          priceInfo={priceGroup.find(item => item.type === 'HOUR')}
          type="Час"
          checked={priceRate === 'HOUR'}
          onChange={() => {
            setPriceRate('HOUR');
            setCurrentPriceGroup({ ...priceGroup.find(item => item.type === 'HOUR') });
          }}
        />
      )}

      {/* <div
        className="flex flex-col"
        style={{
          gap: px(10),
        }}
      >
        <div>
          <p style={{ fontSize: px(20), lineHeight: px(26) }} className="font-normal">
            Период
          </p>
          <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
            Указать время работы
          </p>
        </div>
        <Period
          onlyTime
          openPicker={openPicker}
          pickerDate={pickerDate}
          type={type}
          paddingBottom={13}
          priceDiscountAction={priceDiscountAction}
        />
      </div> */}
      {/* <div
        style={{
          paddingTop: px(40),
          paddingBottom: px(40),
        }}
      >
        <TarifInfo
          header={getHeader(type, priceDiscountAction)?.title}
          activeIds={getHeader(type, priceDiscountAction)?.activeIds}
          type={type}
          priceDiscountAction={priceDiscountAction}
          openPicker={openPicker}
          pickerDate={pickerDate}
          drumData={drumData}
        />
      </div>
      <div style={{ gap: px(20) }} className="flex flex-col">
        {tarifCardValues?.map(item => (
          <div key={item?.id} className="flex items-center">
            <div />
            <div
              style={{
                paddingLeft: px(100),
                paddingRight: px(69),
              }}
            >
              <TarifCard
                price={item?.price}
                time={item?.time}
                endTime={item?.endTime}
                typeTime={item?.typeTime}
                isSunActive={item?.isSunActive}
              />
            </div>
            <Checkbox
              margin
              checked={selectedOption === item?.value}
              value={item?.value}
              onChange={() => {}}
              style={{
                margin: '0px',
              }}
            />
          </div>
        ))}
      </div> */}
      {/* <p style={{ fontSize: px(20), lineHeight: px(27) }} className="font-normal">
        Период
      </p>
      <p
        style={{ fontSize: px(15), lineHeight: px(20), marginBottom: px(4) }}
        className="font-normal"
      >
        Указать время действия
      </p>

      <div style={{ marginBottom: px(37) }}>
        <CheckboxFieldGroup
          multiple
          allownce
          title="Оплата при заезде"
          items={[
            {
              label: 'Банковские карты',
              value: 'card',
            },
            { label: 'Денежные переводы', value: 'money' },
            { label: 'Наличные', value: 'cash' },
          ]}
          value={payment}
          onChange={payment => setAllownaceGroup({ payment })}
        />
      </div>

      <div style={{ marginBottom: px(39) }}>
        <p
          style={{ fontSize: px(20), lineHeight: px(27), marginBottom: px(20) }}
          className="font-normal"
        >
          Предоплата
        </p>
        <div className="flex items-center justify-between" style={{ marginBottom: px(20) }}>
          <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
            Размер аванса (не &#60; комиссии)
          </p>
          <p
            style={{ fontSize: px(20), lineHeight: px(20) }}
            className="font-normal text-[#FF0A0A]"
          >
            20 %
          </p>
        </div>
      </div>

      <div style={{ marginBottom: px(39) }}>
        <p style={{ fontSize: px(20), lineHeight: px(27) }} className="font-normal">
          Возврат денег
        </p>
        <p
          style={{ fontSize: px(15), lineHeight: px(20), marginBottom: px(20) }}
          className="font-normal"
        >
          При бронировании. Указать период
        </p>
        <div className="flex items-center justify-between" style={{ marginBottom: px(20) }}>
          <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
            100 % возврат за (часов)
          </p>
          <p
            style={{ fontSize: px(20), lineHeight: px(20) }}
            className="font-normal text-[#39CA24]"
          >
            120
          </p>
        </div>

        <div className="flex items-center justify-between" style={{ marginBottom: px(20) }}>
          <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
            <span
              style={{ color: '#0A84FE' }}
              onClick={() => setShowSeventyPicker(true)}
              aria-hidden
            >
              {refund75 || '75 %'}
            </span>{' '}
            возврат в период (часов)
          </p>
          <p
            style={{ fontSize: px(20), lineHeight: px(20) }}
            className="font-normal text-[#39CA24]"
          >
            72-120
          </p>
          <Picker
            singleItem
            title="Начало от номера"
            show={showSeventyPicker}
            onClose={() => setShowSeventyPicker(false)}
            data={{
              refund75: interestData.interest.slice(50, -1),
            }}
            onChange={({ refund75 }) => setAllownaceGroup({ refund75 })}
            value={{
              refund75,
            }}
            button
            isLine
          />
        </div>

        <div className="flex items-center justify-between" style={{ marginBottom: px(20) }}>
          <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
            50 % возврат за (часов)
          </p>
          <p
            style={{ fontSize: px(20), lineHeight: px(20) }}
            className={`font-normal ${refund50 === '0' ? 'text-[#FF0A0A]' : 'text-[#0A84FE]'}`}
            onClick={() => setShowFiftyPicker(true)}
            aria-hidden
          >
            {refund50 || '48'}
          </p>
          <Picker
            singleItem
            title="50 % возврат"
            show={showFiftyPicker}
            onClose={() => setShowFiftyPicker(false)}
            data={{
              refund50: hoursNumber.hoursNumber,
            }}
            onChange={({ refund50 }) => setAllownaceGroup({ refund50 })}
            value={{
              refund50,
            }}
            button
            isLine
          />
        </div>

        <div className="flex items-center justify-between" style={{ marginBottom: px(20) }}>
          <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
            0 % возврат за менее (часов)
          </p>
          <p
            style={{ fontSize: px(20), lineHeight: px(20) }}
            className={`font-normal ${refund0 === '0' ? 'text-[#FF0A0A]' : 'text-[#0A84FE]'}`}
            onClick={() => setShowZeroPicker(true)}
            aria-hidden
          >
            {refund0 || '24'}
          </p>
          <Picker
            singleItem
            title="0 % возврат"
            show={showZeroPicker}
            onClose={() => setShowZeroPicker(false)}
            data={{
              refund0: hoursNumber.hoursNumber,
            }}
            onChange={({ refund0 }) => setAllownaceGroup({ refund0 })}
            value={{
              refund0,
            }}
            button
            isLine
          />
        </div>

        <div className="flex items-center justify-between" style={{ marginBottom: px(20) }}>
          <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
            100 % при отказе в заезде
          </p>
          <div style={{ paddingRight: px(8) }}>
            <div
              style={{
                width: px(17),
                height: px(17),
                backgroundColor: '#39CA24',
                cursor: 'pointer',
              }}
            />
          </div>
        </div>
      </div>

      {type === 'FISHING' ? (
        <div style={{ marginBottom: px(39) }}>
          <CheckboxFieldGroup
            multiple
            allownce
            title="Скидки при бронировании"
            items={[
              {
                label: 'Клубные карты',
                value: 'card',
              },
              { label: 'Подарочные сертификаты', value: 'cert' },
              { label: 'Промокоды', value: 'promo' },
              { label: 'Купоны', value: 'ticket' },
            ]}
            value={discounts}
            onChange={discounts => setAllownaceGroup({ discounts })}
          />
        </div>
      ) : (
        type === 'RELAX' && (
          <div style={{ marginBottom: px(39) }}>
            <div style={{ marginBottom: px(20) }}>
              <CheckboxFieldGroup
                multiple
                allownce
                title="Скидки при бронировании"
                items={[
                  {
                    label: 'Клубные карты',
                    value: 'card',
                  },
                  { label: 'Подарочные сертификаты', value: 'cert' },
                ]}
                value={discounts}
                onChange={discounts => setAllownaceGroup({ discounts })}
              />
            </div>

            <div className="flex items-center justify-between" style={{ marginBottom: px(20) }}>
              <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
                Промокоды системы брони...
              </p>
              <div style={{ paddingRight: px(8) }}>
                <div
                  style={{
                    width: px(17),
                    height: px(17),
                    backgroundColor: '#39CA24',
                    cursor: 'pointer',
                  }}
                />
              </div>
            </div>
            <div className="flex items-center justify-between" style={{ marginBottom: px(20) }}>
              <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
                Клубная карта системы брони...
              </p>
              <div style={{ paddingRight: px(8) }}>
                <div
                  style={{
                    width: px(17),
                    height: px(17),
                    backgroundColor: '#39CA24',
                    cursor: 'pointer',
                  }}
                />
              </div>
            </div>
          </div>
        )
      )}

      <div style={{ marginBottom: px(39) }}>
        <CheckboxFieldGroup
          multiple
          allownce
          title="Бронирование при наличии"
          items={[
            {
              label: 'Клубная карта',
              value: 'card',
            },
            { label: 'Рекомендации', value: 'recomendation' },
            { label: 'Спортивная команда', value: 'team' },
            { label: 'Спортивный клуб', value: 'club' },
            { label: 'Книжка спортсмена', value: 'book' },
          ]}
          value={booking}
          onChange={booking => setAllownaceGroup({ booking })}
        />
      </div>

      <AccessSettingsTime
        title="Открыть для бронирования"
        subTitle="Меняйте период в зависимости от задач, условий, погоды и сезона:"
        description="Открыть"
        checked={isOpen}
        start={openStart}
        end={openEnd}
      />

      <AccessSettingsTime
        title="Заблокировать временно"
        subTitle="Вы можете временно заблокировать просмотр и бронирование, в связи с возникшими обстоятельствами"
        description="Заблокировать"
        checked={isBlocked}
        start={blockStart}
        end={blockEnd}
        block
      />

      <AccessSettingsPeriod />

      {type === 'RELAX' && <AccessSettingsPeriod pause />} */}
    </div>
  );
};

export default PriceSettings;
