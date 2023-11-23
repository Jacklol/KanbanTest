import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { loginBiometric, loginCode } from '../../actions/auth';
import { Icon } from '../../components/Icon';
import FaceIdDot from '../../components/face-id-dot';
import { faceIdPageConstant } from '../../constants/Component';
import { px } from '../../constants/Px';
import { isBiometricSelector, isCodeSelector } from '../../selectors/auth';
import { TypesIcon } from '../../types/TypesIcon';
import cbor from 'cbor';
import axios from 'axios';

export const FaceIdPage = () => {
  const dispatch = useDispatch();
  const axiosInstance = axios.create({
    withCredentials: true,
  });

  const { pathname } = useLocation();
  const navigate = useNavigate();
  const isCode = useSelector(isCodeSelector);
  const isBiometric = useSelector(isBiometricSelector);
  console.log('isBiometric', isBiometric);

  const [code, setCode] = useState('');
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

  const handleChangeCode = (value) => {
    if (code?.length < 4) {
      setCode(code + value);
    }
  };

  const handleClose = () => {
    navigate('/user-profile');
  };

  const onSubmit = async () => {
    const { payload } = await dispatch(
      loginBiometric({
        authCode: code,
        codeToken: isBiometric,
      }),
    );
    payload?.status === 201 && navigate('/user-profile');
  };

  useEffect(() => {
    if (code?.length === 4) {
      try {
        async function fetchData() {
          const { payload } = await dispatch(
            loginCode({
              authCode: code,
              codeToken: isCode,
            }),
          );
          payload?.status === 201 && navigate('/user-profile');
        }

        fetchData();
      } catch (error) {}
    }
  }, [code, dispatch]);

  const loginByKey = async (e) => {
    try {


      const credentialRequestOptions = await axiosInstance.post(
        'http://localhost:3001/api/auth/login/challenge',
        cbor.encode({
          biometricToken: isBiometric,
        }),
        {
          headers: {
            'content-type': 'application/cbor',
            Accept: 'application/cbor',
          },
          responseType: 'arraybuffer',
        },
        {
          biometricToken: isBiometric,
        },
      );
      console.log(credentialRequestOptions);
      const parsedOptions = cbor.decodeFirstSync(credentialRequestOptions.data);
      let credential = await navigator.credentials.get({
        publicKey: parsedOptions,
      });
      await dispatch(
        loginBiometric(
          cbor.encode({
            biometricToken: isBiometric,
            rawId: credential.rawId,
            type: credential.type,
            response: {
              clientDataJSON: credential.response.clientDataJSON,
              authenticatorData: credential.response.authenticatorData,
              signature: credential.response.signature,
              userHandle: credential.response.userHandle,
            },
          }),
        ),
      );
    } catch (error) {}

    /*     const res = await axiosInstance.post(
      'http://localhost:3001/api/auth/login/biometric',
      cbor.encode({
        biometricToken: isBiometric,
        rawId: credential.rawId,
        type: credential.type,
        response: {
          clientDataJSON: credential.response.clientDataJSON,
          authenticatorData: credential.response.authenticatorData,
          signature: credential.response.signature,
          userHandle: credential.response.userHandle,
        },
      }),
      {
        headers: {
          'content-type': 'application/cbor',
          Accept: 'application/cbor',
        },
      },
    ); */
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className='home-add-popup-container'>
      <div className='home-add-popup-container-overflow'>
        <div className='home-add-popup-content'>
          <div
            style={{
              top: px(20),
              left: px(15),
            }}
            className='absolute'
          >
            <Icon
              type={TypesIcon.COLORBACK}
              viewBox='0 0 11.6 19.76'
              width={px(11.6)}
              height={px(17)}
              onClick={handleClose}
            />
          </div>
          <div
            style={{
              padding: `${px(0)}  ${px(15)}`,
            }}
          >
            <p
              style={{
                fontSize: `${px(32)}`,
                lineHeight: ` ${px(43)}`,
                paddingTop: `${px(19)}`,
              }}
              className='font-normal text-[#000000] text-center'
            >
              {greeting}
            </p>

            <div
              className='flex flex-row justify-center'
              style={{
                gap: `${px(19.2)}`,
                paddingTop: `${px(16)}`,
                paddingBottom: `${px(23.5)}`,
              }}
            >
              {[0, 1, 2, 3].map((index) => {
                return <FaceIdDot error={error} code={code} index={index} />;
              })}
            </div>

            <div
              className='grid justify-items-center'
              style={{
                gridTemplateColumns: `${px(24)} ${px(24)} ${px(24)}`,
                gridTemplateRows: `${px(55)} ${px(55)} ${px(55)}`,

                padding: `0 ${px(43)} 0 ${px(46)}`,
                rowGap: `${px(9)}`,
                columnGap: ` ${px(64)}`,
              }}
            >
              {faceIdPageConstant.map((item) =>
                10 > item.id && item.id !== '0' ? (
                  <div
                    className='font-normal flex flex-row justify-stretch '
                    style={{
                      fontSize: `${px(42)}`,
                      lineHeight: `${px(55)}`,
                      padding: 0,
                    }}
                    key={item?.id}
                    onClick={() => {
                      !item?.isText && !item?.isIcon && handleChangeCode(item?.value);
                    }}
                  >
                    {item.value}
                  </div>
                ) : (
                  <div>
                    {item?.isText ? (
                      <div
                        onClick={() => {
                          navigate('/login');
                        }}
                        className='flex flex-column'
                        style={{
                          height: `${px(70)}`,
                          width: `${px(56)}`,
                        }}
                      >
                        {item.value.split(' ').map((item) => {
                          return (
                            <p
                              className='text-[#000000] opacity-30 text-center'
                              style={{
                                fontSize: `${px(20)}`,
                                lineHeight: `${px(22)}`,
                              }}
                            >
                              {item}
                            </p>
                          );
                        })}
                      </div>
                    ) : item?.isIcon && code?.length === 0 ? (
                      <Icon
                        type={`${TypesIcon[item.value]}`}
                        viewBox='0 0 40 40'
                        width={px(43)}
                        height={px(43)}
                        style={{
                          marginTop: `${px(16)}`,
                        }}
                        onClick={(e) => loginByKey(e)}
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
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
