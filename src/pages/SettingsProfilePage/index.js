import { useState } from 'react';
import { Main } from '../../components';
import StyledInput from '../../components/styled-input';
import { px } from '../../constants/Px';

export const SettingsProfilePage = () => {
  const values = {
    name: '',
    surname: 'Прушак',
    phone: '+375292222273',
    email: 'ogmprushak@mail.ru',
    country: ' Беларусь',
    city: 'Минск',
  };
  const [inputs, setInputs] = useState(values);

  const arrayTitles = ['Имя', 'Фамилия', 'Телефон (логин)', 'Почта электронная', 'Страна', 'Город'];
  const arrayPlacegolders = [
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
  const valuePairs = Object.entries(values); // [['login', '2222'], ['pass', '2111'], ['name', '3323']]
  return (
    <Main title='Личная информация'>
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
        className='flex col'
      >
        <div
          style={{
            gap: px(10),
          }}
          className='min-w-full'
        >
          {valuePairs.map(([key, value], index) => (
            <StyledInput
              key={key}
              title={arrayTitles[index]}
              placeholder={arrayPlacegolders[index]}
              value={inputs[key] || ''}
              onChange={(e) => handleInputChange(key, e.target.value)}
              isMarginBottom
            />
          ))}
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
        <div className='flex min-w-full' style={{
          gap: px(10)
        }}></div>
    </Main>
  );
};
