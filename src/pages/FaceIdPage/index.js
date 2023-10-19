import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Icon } from '../../components/Icon';
import { px } from '../../constants/Px';
import { SizesButton } from '../../constants/SizeButton';
import { TypesButton } from '../../types/TypesButton';
import { TypesIcon } from '../../types/TypesIcon';
import * as S from './styled';
import { authCode, profile } from '../../api/auth';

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


  const faceIdPageConstant = [
    {id:'1', value: '1', isIcon: false, position:'left' },
    {id:'2', value: '2', isIcon: false, position:'center' },
    {id:'3', value: '3', isIcon: false, position:'right'},
    {id:'4', value: '4', isIcon: false, position:'left'},
    {id:'5', value: '5', isIcon: false,position:'center'},
    {id:'6', value: '6', isIcon: false,position:'right'},
    {id:'7', value: '7', isIcon: false, position:'left'},
    {id:'8', value: '8', isIcon: false,position:'center'},
    {id:'9', value: '9', isIcon: false,position:'right'},
    {id:'10', value: 'Не могу войти', isIcon: false, isText:true,position:'left'},
    {id:'0', value: '0', isIcon: false,position:'center'},
    {id:'12', value: 'TOUCHID', isIcon: true,position:'right'},
  ]

  const handleChangeCode = (value) => {
   
      setCode(code+value);
    
  };

  const handleClose = () => {
    navigate('/login');
  };

  const handleAddCode = async () =>{

    try {
      const response = authCode({authCode: '4444'})
    } catch (error) {}
  };

  
  const handleProfile = async (e) =>{

    try {
      e.preventDefault()
      const response = profile()
console.log('response', response )
    } catch (error) {}
  };
 
 /*  handleProfile() */
/*   handleAddCode() */


/* const handleSubmit = (e) => {
  e.preventDefault();

  const requestObject = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email: ogmprushak@mainStylis.r }),
  };
  fetch(`${process.env.REACT_APP_API_URL}/subscription`, requestObject)
    .then((response) => {
      if (response.status === 409) {
        setIsChecked(false);
      } else if (response.status === 421) {
        setIsChecked(false);
      } else if (response.status === 400) {
        setIsChecked(false);
      } else if (response.status === 201) {
        setIsChecked(false);
      } else {
        setIsChecked(false);
      }
      return response.json();
    })
    .catch((error) => {
      setIsChecked(false);
    });
};
  handleSubmit() */

  return (
    <>
    <main>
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
                  position={item?.position}
                  id={item?.id==='10'? 30:''}
                  onClick={()=>{handleChangeCode(item?.value)}}
                >
                  {item?.isText?<S.StyledButtonWords>{item.value.split(' ').map((item) => {
                      return (<S.StyledText>{item}</S.StyledText>);
                    })}</S.StyledButtonWords>:

                    (item?.isIcon?<Icon
                        type={`${ TypesIcon[item.value] }`}
                        viewBox='0 0 40 40'
                        width={px(40)}
                        height={px(40)}
                      />:item.value)
                  }
                </S.StyledButtonCastom>             
        
          ))}
        </S.StyledKeyBoard>
      </S.StyledWrap>
    </main>
    </>
  );
};
