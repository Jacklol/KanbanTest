import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Icon } from '../../components/Icon';
import { px } from '../../constants/Px';
import { SizesButton } from '../../constants/SizeButton';
import { TypesButton } from '../../types/TypesButton';
import { TypesIcon } from '../../types/TypesIcon';
import * as S from './styled';

import { loginBiometric, loginCode } from '../../actions/auth/thunks';



export const FaceIdPage = () => {
  const dispatch = useDispatch();
  const [code, setCode] = useState('');
  const navigate = useNavigate();

  const [greeting, setGreeting] = useState("");

  useEffect(() => {
    const date = new Date();
    const hour = date.getHours();

    if (hour >= 6 && hour < 12) {
      setGreeting("Доброе утро!");
    } else if (hour >= 12 && hour < 18) {
      setGreeting("Добрый день!");
    } else {
      setGreeting("Добрый вечер!");
    }
  }, []);

/*   const faceIdPageConstant = [
    { id: '1', buttons: ['1', '2', '3'] },
    { id: '2', buttons: ['4', '5', '6'] },
    { id: '3', buttons: ['7', '8', '9'] },
    { id: '4', buttons: ['5', '0', '9'] },
  ]; */
  const faceIdPageConstant = ['1','2','3', '4', '5', '6','7', '8','9', '10', '11', '12']

  const handleChangeCode = (value) => {
    if (code) {
      setCode(code.push(value));
    }
  };

  const handleClose = () => {
    navigate('/login');
  };



  const handleLoginBiometric = async () => {
    try {
      dispatch(
        loginBiometric(),
      );  
    } catch (err) {
      console.log(err);
    } finally {
     
    }
  };

  const handleLoginCode = async () => {
    try {
      dispatch(
        loginCode({authCode: '', codeToken: ' '}),
      );  
    } catch (err) {
      console.log(err);
    } finally {
     
    }
  };

  useEffect(() => {  

/*     if (code?.length === 4) {
      loginCode({authCode: '', codeToken: ' '}),
    }  */
  }, [code]);

  return (
    <section>
      <S.StyledIconWrap onClick={handleClose}>
        <Icon
          type={TypesIcon.COLORBACK}
          viewBox='0 0 11.6 19.76'
          width={px(11.6)}
          height={px(17)}
        />
      </S.StyledIconWrap>
      <S.StyledWrap>
        <S.StyledHeader>{greeting}</S.StyledHeader>
        <S.StyledRowDot>
          <S.StyledDot color='red' />
          <S.StyledDot />
          <S.StyledDot />
          <S.StyledDot />
        </S.StyledRowDot>

        <S.StyledKeyBoard>
          {faceIdPageConstant.map((item, index) => (           
       
                <S.StyledButtonCastom
                  typeButton={TypesButton.NOCOLOR}
                  size={SizesButton.M}
                  type='submit'
                  formId='form-add-address'
                  key={index}
                  onClick={handleChangeCode(item)}
                >
                  {item}
                </S.StyledButtonCastom>             
        
          ))}
        </S.StyledKeyBoard>
      </S.StyledWrap>
    </section>
  );
};
