
import { SizesButton } from '../../constants/SizeButton';
import { TypesButton } from '../../types/TypesButton';
import * as S from './styled';

export const FaceIdPage = () => {
  const faceIdPageConstant = [
    { id: '1', buttons: ['1', '2', '3'] },
    { id: '2', buttons: ['4', '5', '6'] },
    { id: '3', buttons: ['7', '8', '9'] },
    { id: '4', buttons: ['7', '0', '9'] },
  ];

  return (
    <section>
      <S.StyledWrap>
        <S.StyledHeader>Доброе утро!</S.StyledHeader>
        <S.StyledRow>
          <S.StyledDot />
          <S.StyledDot />
          <S.StyledDot />
          <S.StyledDot />
        </S.StyledRow>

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
