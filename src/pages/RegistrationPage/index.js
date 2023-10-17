import { Icon } from '@/components/Icon';
import { colors } from '@/constants/Colors';
import { TypesIcon } from '@/types/TypesIcon';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { singnUp, verify } from '../../actions/auth/thunks';
import * as S from './styled';
import { useNavigate } from 'react-router-dom';
import Checkbox from '../../components/checkbox';


export const RegistrationPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [isValidPhone, setIsValidPhone] = useState(true);
  const [isCode, setIsCode] = useState(false);
  const [isValidCode, setIsValidCode] = useState(true);
  const [isChecked, setIsChecked] = useState(false);
  
  const handleChangePhone = (e) => {
    const regex =     
      /^((8|\+374|\+994|\+995|\+375|\+7|\+380|\+38|\+996|\+998|\+993)[\- ]?)?\(?\d{3,5}\)?[\- ]?\d{1}[\- ]?\d{1}[\- ]?\d{1}[\- ]?\d{1}[\- ]?\d{1}(([\- ]?\d{1})?[\- ]?\d{1})?$/;       
    setIsValidPhone(regex.test(phone)); 
    setPhone(e.target.value)
};

  const handleReg = () => {
   
    setIsCode((prev) => !prev);

    dispatch(singnUp({ phone, name }));
  };

    const handleChangeCode = (e) => {
    let valid =  e.target.value?.length === 4;
    setIsValidCode(valid); 
    setCode(e.target.value)
};

  const handleRegCode = () => {   

    dispatch(verify({ phone, code }));
  };

  const handleClose = () => {
    navigate('/');
  };

  const navigatePrivacy= ()=>{
    isChecked&& navigate('/privacy')
  }

  const px = (size) => `min(calc(${size} * 0.3125vw), calc(${size} * 2.4px))`;

  return (
    <>
      <div>
        <main>
          <S.StyledContainer>
            <div>
              <S.StyledIconWrap>
                <Icon
                  type={TypesIcon.CLOSE}
                  viewBox='0 0 17 17'
                  width={px(17)}
                  height={px(17)}
                  onClick={handleClose}
                />
              </S.StyledIconWrap>
              <S.StyledHeaderContainer>
                <Icon
                  type={TypesIcon.HUMAN}
                  viewBox='0 0 40 40'
                  width={px(40)}
                  height={px(40)}
                  fill={colors.black}
                />
                <S.StyledText className='text-center'>Регистрация</S.StyledText>
              </S.StyledHeaderContainer>
              <S.StyledInput
                className={`${!isValidPhone && "error"}`}
                placeholder='Введите номер телефона...'
                onChange={handleChangePhone}
                value={phone}
                disabled={isCode}
              />
              {!isCode && (
                <S.StyledInput
                  placeholder='Введите имя, название...'
                  onChange={(e) => setName(e.target.value)}
                  value={name}
                />
              )}
              {isCode && (
                <S.StyledInput
                  placeholder='Ввести код…'
                  onChange={handleChangeCode}
                  value={code}
                />
              )}
              {!isCode && (
              <Checkbox
                  onChange={(e) => setIsChecked(e.target.checked)}
                  checked={isChecked}
                  isChecked={isChecked}
                  className='mb-20'
                  label='Согласие  на обработку данных'
                  onClick={navigatePrivacy}
                />
              )}  
              <S.StyledButton
                type='submit'
                onClick={!isCode ? handleReg : handleRegCode}
                disabled={!isCode? (!phone || !name || !isValidPhone ||   !isChecked) : (!code || !isValidCode)}
              >
                Зарегистрироваться
              </S.StyledButton>
            </div>
          </S.StyledContainer>
        </main>
      </div>
    </>
  );
};
