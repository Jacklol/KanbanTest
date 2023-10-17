import { useEffect, useState } from 'react';
import { SizesButton } from '../../constants/SizeButton';
import { TypesButton } from '../../types/TypesButton';
import * as S from './styled';
import { Icon } from '../../components/Icon';
import { TypesIcon } from '../../types/TypesIcon';
import { px } from '../../constants/Px';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { getUser } from '../../actions/user/thunks/getUser';
import { getBiometric } from '../../actions/user/thunks/getBiometric';



export const FaceIdPage = () => {
  const dispatch = useDispatch();
  const [code, setCode] = useState('');
  const navigate = useNavigate();

  const faceIdPageConstant = [
    { id: '1', buttons: ['1', '2', '3'] },
    { id: '2', buttons: ['4', '5', '6'] },
    { id: '3', buttons: ['7', '8', '9'] },
    { id: '4', buttons: ['Не могу войти', '0', '9'] },
  ];

  const handleChangeCode = (value) => {
    if (code) {
      setCode(code.push(value));
    }
  };

  const handleClose = () => {
    navigate('/login');
  };

  useEffect(() => {
    dispatch(getBiometric());
  }, []);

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
        <S.StyledHeader>Доброе утро!</S.StyledHeader>
        <S.StyledRowDot>
          <S.StyledDot color='red' />
          <S.StyledDot />
          <S.StyledDot />
          <S.StyledDot />
        </S.StyledRowDot>

        <S.StyledKeyBoard>
          {faceIdPageConstant.map((row) => (
            <S.StyledRow key={row.id}>
              {row.buttons.map((item, index) => (
                <S.StyledButtonCastom
                  typeButton={TypesButton.NOCOLOR}
                  size={SizesButton.M}
                  type='submit'
                  formId='form-add-address'
                  key={index}
                >
                  {item}
                </S.StyledButtonCastom>
              ))}
            </S.StyledRow>
          ))}
        </S.StyledKeyBoard>
      </S.StyledWrap>
    </section>
  );
};
