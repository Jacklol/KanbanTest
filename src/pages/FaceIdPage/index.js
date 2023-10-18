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
console.log('code', code)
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


  const faceIdPageConstant = [
    {id:'1', value: '1', isIcon: false },
    {id:'2', value: '2', isIcon: false},
    {id:'3', value: '3', isIcon: false},
    {id:'4', value: '4', isIcon: false},
    {id:'5', value: '5', isIcon: false},
    {id:'6', value: '6', isIcon: false},
    {id:'7', value: '7', isIcon: false},
    {id:'8', value: '8', isIcon: false},
    {id:'9', value: '9', isIcon: false},
    {id:'10', value: '10', isIcon: true},
    {id:'11', value: '11', isIcon: false},
    {id:'12', value: '12', isIcon: false},
  ]

  const handleChangeCode = (value) => {
   
      setCode(code+value);
    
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

    const response = await  dispatch(
        loginCode({authCode: '', codeToken: ' '}),
      );  
    console.log('response', response)
  };
  
  handleLoginCode()
  useEffect(() => {  
    if(code?.length === 4) {
      try {
      dispatch(
          loginCode({authCode: '', codeToken: ' '}),
        );  
      } catch (error) {
        console.log('error', error)
      }
    }
    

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
          <S.StyledDot  />
          <S.StyledDot />
          <S.StyledDot />
        </S.StyledRowDot>

        <S.StyledKeyBoard>
          {faceIdPageConstant.map((item) => (           
       
                <S.StyledButtonCastom
                  typeButton={TypesButton.NOCOLOR}
                  size={SizesButton.M}
                  type='submit'
                  formId='form-add-address'
                  key={item?.id}
                  onClick={()=>{handleChangeCode(item?.value)}}
                >
                  {item.value}
                </S.StyledButtonCastom>             
        
          ))}
        </S.StyledKeyBoard>
      </S.StyledWrap>
    </section>
  );
};
