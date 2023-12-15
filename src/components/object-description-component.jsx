import React, { useCallback, useEffect, useState } from 'react';
import { objectDescriptionPageData, test, timeDate } from '../constants/Component';
import { px } from '../constants/Px';
import ObjectNameObjectDescriptionPage from './object-name-object-description-page';
import GalleryObjectDescriptionPage from './gallery-object-description-page';
import RulesObjectDescriptionPage from './rules-object-description-page';
import MapsObjectDescriptionPage from './maps-object-description-page';
import ContactsObjectDescriptionPage from './contacts-object-description-page';
import RoundedButton from './rounded-button';
import { Icon } from './Icon';
import { TypesIcon } from '../types/TypesIcon';
import DatePicker from './date-picker';
import HeaderColorBack from './header-colorback';
import { updateContacts } from '../actions/contacts';
import { useDispatch } from 'react-redux';
import { debounce } from 'lodash';
import { updateEvent } from '../actions/event';

export const ObjectDescriptionComponent = ({ data, contacts, isVisible }) => {
  const dispatch = useDispatch();
  const [id, setId] = useState(null);
  const [isPeriod, setIsPeriod] = useState('');
  const [show, setShow] = useState(false);

  const [timePhone1, setTimePhone1] = useState({
    hour: contacts?.mainPhoneStartTime || 'Время.',
  });
  const [endTimePhone1, setEndTimePhone1] = useState({
    hour: contacts?.mainPhoneEndTime || 'Период',
  });
  const [timePhone2, setTimePhone2] = useState({
    hour: contacts?.secondaryPhoneStartTime || 'Время.',
  });
  const [endTimePhone2, setEndTimePhone2] = useState({
    hour: contacts?.secondaryPhoneEndTime || 'Период',
  });

  const [inputsData, setInputsData] = useState({
    objectName: data?.name,
    objectDescription: data?.description,
    objectRules: contacts?.termsAndRules,
    country: contacts?.country,
    region: contacts?.region,
    area: contacts?.district,
    city: contacts?.town,
    street: contacts?.street,
    phone1: contacts?.mainPhone,
    phone2: contacts?.secondaryPhone,
    email: contacts?.email,
    whatsApp: contacts?.whatsAppLink,
    telegram: contacts?.telegramLink,
    viber: contacts?.viberLink,
    geo: contacts?.coordinates,
    network: contacts?.socialPageLink,
    webPage1: contacts?.websiteLink,
    webPage2: '',
    accountId: contacts?.eventId,
  });

  const updatedData = () => {
    setInputsData((inputsData) => {
      dispatch(
        updateContacts({
          id: data?.id,
          contactsData: {
            country: inputsData?.country,
            region: inputsData?.region,
            district: inputsData?.area,
            street: inputsData?.street,
            town: inputsData?.city,
            termsAndRules: inputsData?.objectRules,
            mainPhone: inputsData?.phone1,
            mainPhoneStartTime: timePhone1?.hour,
            mainPhoneEndTime: endTimePhone1?.hour,
            secondaryPhone: inputsData?.phone2,
            secondaryPhoneStartTime: timePhone2?.hour,
            secondaryPhoneEndTime: endTimePhone2?.hour,
            email: inputsData?.email,
            whatsAppLink: inputsData?.whatsApp,
            telegramLink: inputsData?.telegram,
            viberLink: inputsData?.viber,
            socialPageLink: inputsData?.network,
            websiteLink: inputsData?.webPage1,
            coordinates: inputsData?.geo,
          },
        }),
      );
      return inputsData;
    });
  };
  const updatedNameAndDescription = () => {
    setInputsData((inputsData) => {
      dispatch(
        updateEvent({
          dataObj: {
            name: inputsData.objectName,
            eventType: data?.eventType,
            discipline: data?.discipline,
            discount: data?.discount,
            direction: data?.direction,
            ball: data?.ball,
            participant: data?.participant,
            price: data?.price,
            service: data?.service,
            standing: data?.standing,
            tournament: data?.tournament,
            coordinates: data?.coordinates,
            country: data?.country,
            region: data?.region,
            blockMessage: data?.blockMessage,
            description: inputsData.objectDescription,
          },
          id: data?.id,
        }),
      );
      return inputsData;
    });
  };

  const update = useCallback(
    debounce(() => updatedData(), 2000),
    [],
  );

  const updateNameAndDescription = useCallback(
    debounce(() => updatedNameAndDescription(), 2000),
    [],
  );
  const cleanAll = () => {
    dispatch(
      updateContacts({
        id: data?.id,
        contactsData: {
          country: '',
          region: '',
          district: '',
          street: '',
          town: '',
          termsAndRules: '',
          mainPhone: '',
          mainPhoneStartTime: '',
          mainPhoneEndTime: '',
          secondaryPhone: '',
          secondaryPhoneStartTime: '',
          secondaryPhoneEndTime: '',
          email: '',
          whatsAppLink: '',
          telegramLink: '',
          viberLink: '',
          socialPageLink: '',
          websiteLink: '',
          coordinates: [],
        },
      }),
    );
    dispatch(
      updateEvent({
        dataObj: {
          name: '',
          eventType: data?.eventType,
          discipline: data?.discipline,
          discount: data?.discount,
          direction: data?.direction,
          ball: data?.ball,
          participant: data?.participant,
          price: data?.price,
          service: data?.service,
          standing: data?.standing,
          tournament: data?.tournament,
          coordinates: data?.coordinates,
          country: data?.country,
          region: data?.region,
          blockMessage: data?.blockMessage,
          description: '',
        },
        id: data?.id,
      }),
    );
  };

  const handleInputChange = (key, value) => {
    key === 'geo'
      ? setInputsData((prevInputs) => ({
          ...prevInputs,
          [key]: [value],
        }))
      : setInputsData((prevInputs) => ({
          ...prevInputs,
          [key]: value,
        }));
    update();
  };

  const openPicker = (id, label) => {
    setId(id);
    setIsPeriod(label);
    setShow(true);
  };

  const handleClear = () => {
    setInputsData(objectDescriptionPageData);
    cleanAll();
    updatedNameAndDescription();

    setTimePhone1({
      hour: 'Время.',
    });
    setTimePhone2({
      hour: 'Время.',
    });
    setEndTimePhone2({
      hour: 'Период',
    });
    setEndTimePhone1({
      hour: 'Период',
    });
  };
  useEffect(() => {
    !show && updatedData();
  }, [show]);

  return (
    <div>
      <DatePicker
        singleItem={true}
        title='Время. Период'
        setShow={setShow}
        show={show}
        data={timeDate}
        setPickerValue={
          id === 6 && isPeriod === 'start'
            ? setTimePhone1
            : id === 6 && isPeriod === 'end'
            ? setEndTimePhone1
            : id === 7 && isPeriod === 'start'
            ? setTimePhone2
            : id === 7 && isPeriod === 'end'
            ? setEndTimePhone2
            : () => {}
        }
        pickerValue={
          id === 6 && isPeriod === 'start'
            ? timePhone1
            : id === 6 && isPeriod === 'end'
            ? endTimePhone1
            : id === 7 && isPeriod === 'start'
            ? timePhone2
            : id === 7 && isPeriod === 'end'
            ? endTimePhone2
            : ''
        }
        buttonTitle='Применить'
      />
      <div className='bg-[white] fixed top-0 right-0 z-10 w-full'>
        <HeaderColorBack onClick={() => {}} />
      </div>

      <div
        style={{
          paddingBottom: px(80),
          paddingTop: px(80),
        }}
      >
        <ObjectNameObjectDescriptionPage
          setInputsData={setInputsData}
          inputsData={inputsData}
          update={updateNameAndDescription}
        />

        <GalleryObjectDescriptionPage />

        <RulesObjectDescriptionPage
          setInputsData={setInputsData}
          inputsData={inputsData}
          update={update}
        />

        <MapsObjectDescriptionPage />

        <ContactsObjectDescriptionPage
          inputsData={inputsData}
          endTimePhone1={endTimePhone1}
          endTimePhone2={endTimePhone2}
          timePhone1={timePhone1}
          handleInputChange={handleInputChange}
          timePhone2={timePhone2}
          openPicker={openPicker}
        />

        <div
          id='scroll'
          style={{
            bottom: px(-8),
          }}
          className={` fixed  left-[51%]  z-[1000] transition-all duration-200  -translate-x-1/2 -translate-y-1/2 transform flex row justify-center items-center
             ${isVisible ? 'opacity-100' : 'opacity-0'} `}
        >
          {
            <RoundedButton onClick={handleClear} bgShadow>
              <Icon
                type={TypesIcon.ROUNDEDRETURN}
                viewBox='0 0 28.451 26.164'
                width={px(28.451)}
                height={px(26.164)}
              />
            </RoundedButton>
          }
        </div>
      </div>
    </div>
  );
};

export default ObjectDescriptionComponent;
