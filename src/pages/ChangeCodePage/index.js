import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Main } from '../../components';
import { Icon } from '../../components/Icon';
import { px } from '../../constants/Px';
import { TypesButton } from '../../types/TypesButton';
import { TypesIcon } from '../../types/TypesIcon';
import * as S from './styled';
import { changeCodePageConstant, faceIdPageConstant } from '../../constants/Component';

export const ChangeCodePage = () => {
  const navigate = useNavigate();
  const [code, setCode] = useState('');

  const handleChangeCode = (value) => {
    if (code?.length < 4) {
      setCode(code + value);
    }
  };

  console.log(code[code.length - 1]);

  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <Main>
      <S.StyledKeyBoard>
        {changeCodePageConstant.map((item) =>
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
            <div>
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
              )  : (
                <div
                  style={{
                    fontSize: `${px(42)}`,
                    lineHeight: `${px(55)}`,
                    paddingTop: `${px(8.5)}`,
                    paddingLeft: `${px(50)}`,
                    paddingRight: `${px(50)}`,
                    fontWeight: 400,
                  }}
                >
                  {item.value}
                </div>
              )}
            </div>
          ),
        )}
      </S.StyledKeyBoard>
    </Main>
  );
};
