import { useState } from 'react';
import { Main, StyledAvatar } from '../../components';
import StyledInput from '../../components/styled-input';
import { px } from '../../constants/Px';
import { Icon } from '../../components/Icon';
import { TypesIcon } from '../../types/TypesIcon';
import { useNavigate } from 'react-router';
export const SettingsProfilePage = () => {
  const navigate = useNavigate();

  const values = {
    name: '',
    surname: 'Прушак',
    phone: '+7(996)*******',
    email: 'ogmprushak@mail.ru',
    country: 'Беларусь',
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

  const placeholderPassport = ['XX XX XXXXXX', 'Подразделение...', '00.00.0000', 'XXX-XXX']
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
    <Main title='Личная информация' navigatePatch='/user-profile'>
      <p
        style={{
          fontSize: px(15),
          lineHeight: px(20),
        }}
        className='font-normal'
      >
        Работа с сервисом будет еще удобнее, если Вы заполните все формы
      </p>
      <div
        style={{
          marginTop: px(20),
        }}
        className='flex flex-col '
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
          paddingTop: px(27),
        }}
      >
        Документы. Паспорт
      </p>
      <p
        style={{
          fontSize: px(15),
          lineHeight: px(20),
          paddingBottom: px(34),
        }}
      >
        Для сложных бронирований и аренды
      </p>
      <div
        className='flex min-w-full items-center'
        style={{
          gap: px(21),
          paddingBottom: px(27),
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
              placeholder={placeholderPassport[index]}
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
          marginTop:px(4),
          marginLeft:px(17),
          marginBottom:px(10)
        }}
        className='opacity-50 '
      >
        Копия первого разворота
      </p>
      <div className='border-solid border-[#0a84fe] border-[1px] relative' style={{
        height:px(290),
        marginLeft:px(-15),
        marginRight:px(-15),
        marginBottom:px(27)

      }}>
        <div className=' relative bg-[pink] ' style={{
          marginTop:px(102),
          marginLeft:px(125),
          height:px(70),
          width:px(70)
        }}>
          <div className='transform rotate-90  absolute  '
          style={{top:px(6),
            left:px(24.5)

          }}>
            <Icon
              type={TypesIcon.ARROWLEFT}
              viewBox='0 0 21 14'
              width={px(21)}
              height={px(14)}
            />
          </div>
          <div className='flex flex-row  absolute ' style={{top:px(28),
            left:px(0),
            gap:px(1.6)
          }}>
            <Icon
              type={TypesIcon.ARROWLEFT}
              viewBox='0 0 21 14'
              width={px(21)}
              height={px(14)}
            />
            <div  style={{

paddingLeft:px(4.4)
            }}><Icon
              type={TypesIcon.SEARCH}
              viewBox='0 0 22.357 22.357'
              width={px(21.36)}
              height={px(21.36)}
            /></div>


            <Icon
              type={TypesIcon.ARROWRIGHT}
              viewBox='0 0 21 14'
              width={px(21)}
              height={px(14)}
            />
          </div>
          <div className='transform rotate-90  absolute ' style={{bottom:px(4),
            left:px(24.5)}}>
            <Icon
              type={TypesIcon.ARROWRIGHT}
              viewBox='0 0 21 14'
              width={px(21)}
              height={px(14)}
            />
          </div>

        </div>
<div className='flex flex-row absolute' style={{
  bottom:px(15),
  gap:px(10),
  paddingRight:px(15),
  paddingLeft:px(15)

}}>
  <button className='bg-[lightgreen] rounded-[50%] shadow-md' style={{
    width:px(50),
    height:px(50)
  }}></button>
  <button className='bg-white rounded-[50%] shadow-md' style={{
    width:px(50),
    height:px(50)
  }}></button>
  <button className='bg-white rounded-[50%] shadow-md' style={{
    width:px(50),
    height:px(50)
  }}><Icon
    type={TypesIcon.GALLERY}
    viewBox='0 0 26.827 23.512'
    width={px(26.83)}
    height={px(23.51)}
  /></button>
  <button className='bg-[lightgreen] rounded-[50%] shadow-md' style={{
    width:px(50),
    height:px(50)
  }}></button>
  <button className='bg-white rounded-[50%] shadow-md' style={{
    width:px(50),
    height:px(50)
  }}><Icon
    type={TypesIcon.BIGBASKET}
    viewBox='0 0 20.761 27.868'
    width={px(20.5)}
    height={px(25.23)}
  /></button>
</div>
      </div>





      <div
        className='flex min-w-full items-center'
        style={{
          gap: px(27),
          paddingBottom: px(31),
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
          marginBottom:px(10)
        }}
        className='opacity-50 text-center'
      >
        Лицензии. Права. Прочее…
      </p>
      <img/>
<p style={{
  paddingTop:px(22),
  paddingBottom:px(34)
}}>Регистрационная карта</p>
      <p>Гарантия для сложных бронирований</p>
      <div>
        <Icon
          type={TypesIcon.GALLERY}
          viewBox='0 0 26.827 23.512'
          width={px(26.83)}
          height={px(23.51)}
        />
<p>Фотографии (не Ю 4 шт.)</p>
        <p>Фото ваших выездов </p>
      </div>
    </Main>
  );
};
