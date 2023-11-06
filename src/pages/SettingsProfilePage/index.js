import { useState } from 'react';
import { Main } from '../../components';
import StyledInput from '../../components/styled-input';
import { px } from '../../constants/Px';
import { Icon } from '../../components/Icon';
import { TypesIcon } from '../../types/TypesIcon';
import { useNavigate } from 'react-router';
import AvatarEditor from 'react-avatar-editor';
import ad2Image from '@assets/images/ad-2.png';
export const SettingsProfilePage = () => {
  const navigate = useNavigate();

  const values = {
    name: '',
    surname: 'Прушак',
    phone: '+375292222273',
    email: 'ogmprushak@mail.ru',
    country: ' Беларусь',
    city: 'Минск',
  };
  const valuesPassport = {
    number: '',
    issued: '',
    data: '',
    code: '',
  };

  const [inputs, setInputs] = useState(values);
  const [inputsPassport, setiInputsPassport] = useState(valuesPassport);

  const titlesPerson = [
    'Имя',
    'Фамилия',
    'Телефон (логин)',
    'Почта электронная',
    'Страна',
    'Город',
  ];
  const titlesPassport = ['Серия и номер', 'Кем выдан', 'Дата выдачи', 'Код подразделения'];
  const placeholdersPerson = [
    'Введите имя…',
    'Введите фамилию…',
    'Введите телефон…',
    'Введите адрес электр…',
    'Страна проживания',
    'Город проживания',
  ];

  const handleInputChange = (key, value) => {
    setInputs((prevInputs) => ({
      ...prevInputs,
      [key]: value,
    }));
  };

  const handleInputPassportChange = (key, value) => {
    setiInputsPassport((prevInputs) => ({
      ...prevInputs,
      [key]: value,
    }));
  };
  const valuesPerson = Object.entries(values);
  const valuesPassportEntries = Object.entries(valuesPassport);

  const navigateChangeEmail = () => {
    navigate('/add-email');
  };
  return (
    <Main title='Личная информация' navigatePatch='/user-profile' >
     <AvatarEditor
      image={ad2Image}
      width={250}
      height={250}
      border={50}
      color={[255, 255, 255, 0.6]} // RGBA
      scale={1.2}
      rotate={0}
    />
      <p
        style={{
          fontSize: px(15),
          lineHeight: px(20),
          marginBottom: px(10),
        }}
        className='font-normal'
      >
        Заметили, что кто-то посещает систему без Вашего согласия? Измените код доступа в настройках
        личного кабинета
      </p>
      <div
        style={{
          marginTop: px(27),
        }}
        className='flex flex-col'
      >
        <div className='min-w-full'>
          {valuesPerson.map(([key, value], index) => {
            return (
              <StyledInput
                key={key}
                title={titlesPerson[index]}
                navigate={index === 3 ? navigateChangeEmail : null}
                placeholder={placeholdersPerson[index]}
                value={inputs[key] || ''}
                onChange={(e) => handleInputChange(key, e.target.value)}
                isMarginBottom
              />
            );
          })}
        </div>
      </div>
      <p
        style={{
          fontSize: px(20),
          lineHeight: px(26),
          paddingTop: px(21),
        }}
      >
        Документы. Паспорт
      </p>
      <p
        style={{
          fontSize: px(15),
          lineHeight: px(20),
          paddingBottom: px(29),
        }}
      >
        Для сложных бронирований и аренды
      </p>
      <div
        className='flex min-w-full items-center'
        style={{
          gap: px(21),
          paddingBottom: px(23),
        }}
      >
        <Icon
          type={TypesIcon.PASSPORT}
          viewBox='0 0 26.116 34.821'
          width={px(26.116)}
          height={px(34.821)}
        />
        <p
          style={{
            fontSize: px(20),
            lineHeight: px(26),
          }}
        >
          Паспорт
        </p>
      </div>

      <div className='flex flex-col'>
        <div className='min-w-full'>
          {valuesPassportEntries.map(([key, value], index) => (
            <StyledInput
              key={key}
              title={titlesPassport[index]}
              placeholder={placeholdersPerson[index]}
              value={inputsPassport[key] || ''}
              onChange={(e) => handleInputPassportChange(key, e.target.value)}
              isMarginBottom
            />
          ))}
        </div>
      </div>
      <p
        style={{
          fontSize: px(20),
          lineHeight: px(26),
        }}
        className='opacity-50 text-center'
      >
        Копия первого разворота
      </p>

      <div
        className='flex min-w-full items-center'
        style={{
          gap: px(27),
          paddingBottom: px(30),
          paddingTop: px(27),
        }}
      >
        <Icon
          type={TypesIcon.DOCUMENT}
          viewBox='0 0 20.819 27.331'
          width={px(20.819)}
          height={px(27.331)}
        />
        <p
          style={{
            fontSize: px(20),
            lineHeight: px(26),
          }}
        >
          Документы
        </p>
      </div>
      <p
        style={{
          fontSize: px(20),
          lineHeight: px(26),
        }}
        className='opacity-50 text-center'
      >
        Лицензии. Права. Прочее…
      </p>
    </Main>
  );
};
