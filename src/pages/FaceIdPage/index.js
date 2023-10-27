import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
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
  console.log('code', code);
  const navigate = useNavigate();

  const [greeting, setGreeting] = useState('');
  const [error, setError] = useState(null);

  useEffect(() => {
    const date = new Date();
    const hour = date.getHours();

    if (hour >= 6 && hour < 12) {
      setGreeting('Доброе утро!');
    } else if (hour >= 12 && hour < 18) {
      setGreeting('Добрый день!');
    } else {
      setGreeting('Добрый вечер!');
    }
  }, []);

  const faceIdPageConstant = [
    { id: '1', value: '1', isIcon: false, position: 'left' },
    { id: '2', value: '2', isIcon: false, position: 'center' },
    { id: '3', value: '3', isIcon: false, position: 'right' },
    { id: '4', value: '4', isIcon: false, position: 'left' },
    { id: '5', value: '5', isIcon: false, position: 'center' },
    { id: '6', value: '6', isIcon: false, position: 'right' },
    { id: '7', value: '7', isIcon: false, position: 'left' },
    { id: '8', value: '8', isIcon: false, position: 'center' },
    { id: '9', value: '9', isIcon: false, position: 'right' },
    { id: '10', value: 'Не могу войти', isIcon: false, isText: true, position: 'left' },
    { id: '0', value: '0', isIcon: false, position: 'center' },
    { id: '12', value: 'TOUCHID', isIcon: true, position: 'right' },
  ];

  const handleChangeCode = (value) => {
    if (code?.length < 4) {
      setCode(code + value);
    }
  };

  const handleClose = () => {
    navigate('/login');
  };

  const handleAddCode = async () => {
    try {
      const response = authCode({ authCode: '4444' });
    } catch (error) {}
  };

  const handleProfile = async (e) => {
    try {
      e.preventDefault();
      const response = profile();
      console.log('response', response);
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
  console.log(code[code.length-1])

  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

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
            <S.StyledDot
              border={code?.length !== 4 && '1px solid #030303'}
              opacity={code?.length === 4 ? 1 : 0.3}
              color={
                error
                  ? '#FF0000'
                  : code?.length === 4
                  ? '#00FF11'
                  : code?.length > 0
                  ? '#030303'
                  : null
              }
            />
            <S.StyledDot
              border={code?.length !== 4 && '1px solid #030303'}
              opacity={code?.length === 4 ? 1 : 0.3}
              color={
                error
                  ? '#FF0000'
                  : code?.length === 4
                  ? '#00FF11'
                  : code?.length > 1
                  ? '#030303'
                  : null
              }
            />
            <S.StyledDot
              border={code?.length !== 4 && '1px solid #030303'}
              opacity={code?.length === 4 ? 1 : 0.3}
              color={
                error
                  ? '#FF0000'
                  : code?.length === 4
                  ? '#00FF11'
                  : code?.length > 2
                  ? '#030303'
                  : null
              }
            />
            <S.StyledDot
              border={code?.length !== 4 && '1px solid #030303'}
              opacity={code?.length === 4 ? 1 : 0.3}
              color={
                error
                  ? '#FF0000'
                  : code?.length === 4
                  ? '#00FF11'
                  : code?.length > 3
                  ? '#030303'
                  : null
              }
            />
          </S.StyledRowDot>

          <S.StyledKeyBoard>
            {faceIdPageConstant.map((item) =>
              10 > item.id && item.id !== '0' ? (
                <S.StyledButtonCastom
                  typeButton={TypesButton.NOCOLOR}
                  type='submit'
                  formId='form-add-address'
                  key={item?.id}
                  onClick={() => {
                    !item?.isText && !item?.isIcon && handleChangeCode(item?.value);
                  }}
                >
                  {item.value}
                </S.StyledButtonCastom>
              ) : (
                <div >
                  {item?.isText ? (
                    <S.StyledButtonWords
                      onClick={() => {
                        navigate('/login');
                      }}
                    >
                      {item.value.split(' ').map((item) => {
                        return <S.StyledText>{item}</S.StyledText>;
                      })}
                    </S.StyledButtonWords>
                  ) : item?.isIcon && code?.length === 0 ? (
                    <Icon
                      type={`${TypesIcon[item.value]}`}
                      viewBox='0 0 40 40'
                      width={px(43)}
                      height={px(43)}
                      style={{
                        marginTop: `${px(16)}`,
                      }}
                      onClick={() => {
                        navigate('/face-id');
                      }}
                    />
                  ) : item?.isIcon && code?.length !== 0 ? (
                    <Icon
                      type={TypesIcon.DELETECODE}
                      viewBox='0 0 40 40'
                      width={px(41)}
                      height={px(41)}
                      style={{
                        marginTop: `${px(17)}`,
                      }}
                      onClick={() => {
                        setCode(code.slice(0, -1));
                      }}
                    />
                  ) : (
                    <div  style={{
                      fontSize: `${px(42)}`,
                      lineHeight: `${px(55)}`,
                      paddingTop:`${px(8.5)}`,
                      paddingLeft:`${px(50)}`,
                      paddingRight:`${px(50)}`,
                      fontWeight: 400,
                    }}>{item.value}</div>
                  )}
                </div>
              ),
            )}
          </S.StyledKeyBoard>
        </S.StyledWrap>
      </main>
    </>
  );
};
