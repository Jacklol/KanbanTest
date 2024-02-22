import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router';

import { findCard } from '../../actions/card';
import { cardHolderInvite } from '../../actions/card-holder/thunks';
import { getEvent } from '../../api/event';
import {
  AddLoyalCard,
  Button,
  DatePicker,
  Main,
  ObjectDescriptionTextarea,
  Switch,
} from '../../components';
import { CardInformation } from '../../components/card-information';
import { PeriodBlock } from '../../components/period-block';
import { selectionsDate } from '../../constants/Component';
import { periodData } from '../../constants/Component/date-picker';
import {
  addLeadingZeros,
  addYearsToDate,
  createObjectDram,
  formatMonth,
  formatYear,
  toISO8601,
} from '../../constants/Function';
import { px } from '../../constants/Px';
import { capitalizeFirstLetter } from '../../new-architecture/utils';
import { authActiveIdSelector } from '../../selectors/auth';
import { cardSelector } from '../../selectors/card';

export const PresentCardPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { state, pathname } = useLocation();
  console.log('state', state);
  const card = useSelector(cardSelector);
  console.log(card);
  const date = new Date();
  const hour = date?.getHours();
  const currentYear = date.getFullYear();
  const currentMonth = date.getMonth();
  const currentDay = date.getDate();
  const [show, setShow] = useState(false);
  const [toggle, setToggle] = useState(true);
  const [values, setValues] = useState({
    profileId: `ID ${addLeadingZeros(state?.profileId) || '0000'}`,
    comment: '',
    endTime: `${hour}:00` || '1:00',
    day: `${currentDay}` || '1',
    month: selectionsDate?.month[currentMonth] || 'Январь',
    year: `${currentYear + 5}` || '2023',
  });
  console.log(values);
  const handleChangeCode = event => {
    const number = event?.target?.value?.replace(/[^1-9]/g, '');

    setValues({
      ...values,
      profileId: `ID ${addLeadingZeros(number)}`,
    });
  };

  const handleInputChange = (key, value) => {
    setValues(previousInputs => ({
      ...previousInputs,
      [key]: value,
    }));
  };

  const openPicker = () => {
    setShow(true);
  };

  const onchangeValue = value => {
    setValues({
      ...values,
      day: value?.day,
      month: value?.month,
      year: value?.year,
    });
  };

  const onCLickButtonSubmit = async () => {
    const formDateFile = new FormData();
    console.log('values', values);
    formDateFile.append('profileId', values?.profileId?.replace(/[^1-9]/g, ''));
    formDateFile.append('cardId', state?.cardId?.toString());
    formDateFile.append('message', values?.comment);
    formDateFile.append('status', 'INVITED');
    formDateFile.append(
      'openUntill',
      toISO8601(
        { month: values?.month, day: values?.day, year: values?.year },
        {
          hour: values?.endTime,
        },
      ),
    );
    formDateFile.append('files', []);

    const { payload } = await dispatch(cardHolderInvite(formDateFile));
    if (payload?.status === 201) {
      navigate(`/card-types`);
    }
  };
  console.log(state);
  useEffect(() => {
    if (state?.cardId) {
      dispatch(findCard({ cardId: state?.cardId }));
    }
  }, [state?.cardId]);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  const activeId = useSelector(authActiveIdSelector);
  const [event, setEvent] = useState([]);
  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const eventData = await getEvent({ id: activeId });
        setEvent(eventData.data);
      } catch (error) {
        console.error('Error fetching event:', error);
      }
    };
    fetchEvent();
  }, [activeId]);
  console.log('card', card);
  return (
    <Main title="Вручить карту" light center>
      <p
        style={{
          fontSize: px(15),
          lineHeight: px(20),
        }}
        className="whitespace-pre-wrap text-center font-normal"
      >
        {`Номер карты и QR код\nсгенерируются автоматически`}
      </p>
      <DatePicker
        isLine
        singleItem
        title="Дата"
        show={show}
        setShow={setShow}
        data={createObjectDram(
          ['month', 'day', 'year'],
          periodData?.month,
          periodData?.day,
          periodData?.year,
        )}
        setPickerValue={onchangeValue}
        pickerValue={values}
        buttonTitle="Применить"
      />
      <AddLoyalCard
        cardId={card?.id}
        cardDiscount={`${card?.cardDiscount}%`}
        name={card?.name}
        bgImage={card?.image?.url}
        validity={addYearsToDate(card?.activeDate)}
        logo={{
          imageSrc: event?.EventAttachment?.filter(attachment => attachment.type === 'LOGO')[0]
            ?.imageUrl,
          showLogo: card?.displayLogo,
        }}
      />
      <CardInformation
        data={[
          {
            id: 1,
            title: { label: 'Имя Владельца' },
            value: (
              <div>
                <input
                  type="text"
                  name="my-input"
                  className="font-normal"
                  style={{
                    height: px(36),
                    width: px(120),
                    fontSize: px(20),
                    lineHeight: px(26),
                    textAlign: 'right',
                    border: 'none',
                    appearance: 'none',
                    outline: 'none',
                  }}
                  maxLength="10"
                  value={values.profileId}
                  onChange={handleChangeCode}
                />
              </div>
            ),
            disabled: state?.profileId,
          },
          {
            id: 2,
            title: { label: 'Вид карты. Название' },
            value: card?.name,
          },
          {
            id: 3,
            title: { label: 'Статус карты' },
            value: `${card?.cardDiscount}%`,
          },
        ]}
      />
      <CardInformation
        data={[
          {
            id: 4,
            title: { label: 'Допуск' },
            text: (
              <div>
                <p
                  style={{
                    fontSize: px(32),
                    lineHeight: px(32),
                    paddingBottom: px(10),
                  }}
                  className="whitespace-pre-wrap font-light"
                >
                  {`Открыть\nдля бронирования`}
                </p>
                <p
                  style={{
                    fontSize: px(15),
                    lineHeight: px(20),
                  }}
                  className="font-normal"
                >
                  Меняйте период, в зависимости от задач, условий, погоды и сезона:
                </p>
                <div
                  style={{
                    paddingTop: px(20),
                    paddingBottom: px(15),
                  }}
                  className="flex w-full items-center justify-between"
                >
                  <div>
                    <p
                      className="font-normal"
                      style={{
                        fontSize: px(20),
                        lineHeight: px(26),
                      }}
                    >
                      Открыть
                    </p>
                    <p
                      className="font-normal"
                      style={{
                        fontSize: px(15),
                        lineHeight: px(20),
                      }}
                    >
                      Указать период
                    </p>
                  </div>
                  <Switch toggle={toggle} setToggle={setToggle} />
                </div>
                {toggle && (
                  <PeriodBlock
                    date={{
                      day: `${currentDay}`,
                      time: `${hour}:00`,
                      month: formatMonth(selectionsDate?.month[currentMonth]),
                      year: formatYear(currentYear.toString()),
                    }}
                    activeDate={card?.activeDate}
                    openPicker={openPicker}
                    pickerDate={values}
                  />
                )}
              </div>
            ),
          },
          {
            id: 5,
            title: { label: 'Комментарий' },
            text: (
              <ObjectDescriptionTextarea
                objectStyles={{
                  height: 140,
                  placeholder: 'Вставьте текст или напишите…',
                  paddingTop: 4,
                  paddingLeft: 18,
                  paddingRight: 18,
                  textareaHeight: 132,
                  textareaFontSize: 18,
                  textareaLineHeight: 24,
                }}
                objectKey="comment"
                value={values?.comment}
                setValue={(_, comment) =>
                  setValues({
                    comment: capitalizeFirstLetter(comment),
                  })
                }
              />
            ),
          },
        ]}
        dropDown
        cardHolder
      />
      <Button
        className="w-full border-[1px] border-solid border-[#dddddd]"
        marginTop={20}
        height={60}
        borderRadius={0}
        onClick={onCLickButtonSubmit}
      >
        Вручить карту
      </Button>
    </Main>
  );
};
