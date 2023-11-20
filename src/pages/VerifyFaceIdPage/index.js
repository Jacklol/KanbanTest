import { Icon } from '@/components/Icon';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { profileAuthCode } from '../../actions/profile';
import { CustomAlert, Main, Switch } from '../../components';
import { px } from '../../constants/Px';
import { verifyFaceId } from '../../constants/Component';
import { isCodeSelector } from '../../selectors/auth';

export const VerifyFaceIdPage = () => {
  const dispatch = useDispatch();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const isCode = useSelector(isCodeSelector);
  const [modal, setModal] = useState(false);
  const [toggle, setToggle] = useState(false);


  const handleNavigate = async ({ patch, deleteCode }) => {
    if (!deleteCode) {
      navigate(`/${patch}`);
    } else {
      try {
        dispatch(
          profileAuthCode({
            authCode: '1111',
            codeToken: isCode,

          }),
        );
        setModal(true);
      } catch (error) {}
    }
  };

  const onClickButtonSubmit = () => {
    setModal(false);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <Main navigatePatch='/user-profile' title='Вход и Надежность' light lineHeight={32}>
      <div
        style={{
          marginTop: px(15),
          marginBottom: px(22),
          gap: px(21),
        }}
        className='flex  items-center'
      >
        <div
          style={{
            width: px(218),
          }}
          className='flex flex-col'
        >
          <p
            style={{
              fontSize: px(20),
              lineHeight: px(26),
            }}
            className='font-normal'
          >
            Использовать Touch ID
          </p>
          <p
            style={{
              fontSize: px(15),
              lineHeight: px(20),
            }}
            className='opacity-80 font-normal'
          >
            Для входа и подтверждения операций
          </p>
        </div>
        <div>
          <Switch toggle={toggle} setToggle={setToggle} />
        </div>
      </div>

      <div
        style={{
          gap: px(41),
        }}
        className='flex flex-col'
      >
        {verifyFaceId.map((item) => (
          <div
            key={item.id}
            className='flex items-center'
            onClick={() => {
              handleNavigate({ patch: item.navigatePatch, deleteCode: item?.deleteCode });
            }}
          >
            <div
              style={{
                width: px(48),
              }}
            >
              <Icon
                type={item.iconType}
                viewBox={item.viewBox}
                width={item.width}
                height={item.height}
              />
            </div>
            <p className='font-normal'>{item.title}</p>
          </div>
        ))}
      </div>
      {modal && (
        <CustomAlert
          onClickButtonSubmit={onClickButtonSubmit}
          single
          title={`Код доступа удален`}
          buttonRightText={'Ок'}
        />
      )}
    </Main>
  );
};
