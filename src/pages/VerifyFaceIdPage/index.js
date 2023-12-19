import { Icon } from '@/components/Icon';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { authCodeDelete, signupBiometric } from '../../actions/auth';
import { signupChallenge } from '../../api/auth';
import { CustomAlert, Main, Switch } from '../../components';
import { verifyFaceId } from '../../constants/Component';
import { px } from '../../constants/Px';
import { isBiometricSelector } from '../../selectors/auth';
const cbor = require('cbor');

export const VerifyFaceIdPage = () => {
  const dispatch = useDispatch();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const isBiometric = useSelector(isBiometricSelector);

  const [toggle, setToggle] = useState(isBiometric || false);
  const [error, setError] = useState(false);

  const handleNavigate = async ({ patch, deleteCode }) => {
    if (!deleteCode) {
      navigate(`/${patch}`);
    } else {
      try {
        dispatch(authCodeDelete());
      } catch (error) {}
    }
  };

  const genKey = async (e) => {
    e.preventDefault();
    try {
      let res = await signupChallenge(cbor.encode({}));
      console.log('RES', res);
      const parsedOptions = await cbor.decodeFirstSync(res?.data);

      let credential = await navigator.credentials.create({
        publicKey: parsedOptions,
      });
      console.log('credential', credential);
      setTimeout(async () => {
       const res= await dispatch(
            signupBiometric(
            cbor.encode({
              rawId: credential.rawId,
              type: credential.type,
              response: {
                attestationObject: credential.response.attestationObject,
                clientDataJSON: credential.response.clientDataJSON,
              },
            }),
          ),
        );
        console.log('ressignupBiometric', res);
      }, 3000);
    } catch (error) {
      console.log(error);
      setError(true);
    }
  };
  const onClickButtonSubmit = () => {
    setToggle(false);
    setError(false);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <Main
      navigatePatch='/user-profile'
      title='Вход и Надежность'
      light
      lineHeight={32}
      paddingBottom
    >
      <div
        style={{
          marginTop: px(15),
          marginBottom: px(22),
        }}
        className='flex  items-center justify-between'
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
        <div
          onClick={(e) => {
            !toggle && genKey(e);
          }}
        >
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
        {error && (
          <CustomAlert
            onClickButtonSubmit={onClickButtonSubmit}
            single
            title={'Проверьте настройки WebAuth'}
            buttonRightText={'Ок'}
          />
        )}
      </div>
    </Main>
  );
};
