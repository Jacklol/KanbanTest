import { Icon } from '@/components/Icon';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { authCodeDelete } from '../../actions/auth';
import { Main, Switch } from '../../components';
import { verifyFaceId } from '../../constants/Component';
import { px } from '../../constants/Px';
import axios from "axios";
import cbor from "cbor";

export const VerifyFaceIdPage = () => {
  const dispatch = useDispatch();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const axiosInstance = axios.create({
    withCredentials: true,
  });
  const [toggle, setToggle] = useState(false);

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

    /*let credentialCreationOptions = await request.post(
      "/auth/signup/challenge",
      {}
    );
      */
    let credentialCreationOptions = await axiosInstance.post(
      "http://localhost:3001/api/auth/signup/challenge",
      cbor.encode(),
      {
        headers: {
          "content-type": "application/cbor",
          Accept: "application/cbor",
        },
        responseType: "arraybuffer",
      }
    );

    console.log(credentialCreationOptions);
    const parsedOptions = cbor.decodeFirstSync(credentialCreationOptions.data);


    let credential = await navigator.credentials.create({
      publicKey: parsedOptions,
    });

    console.log(credential.response.attestationObject);

    /*await request.post("/auth/signup/biometric", {
      body: {
        rawId: credential.rawId,
        type: credential.type,
        response: {
          attestationObject: credential.response.attestationObject,
          clientDataJSON: credential.response.clientDataJSON,
        },
      },
    });
    */

/*     await axiosInstance.post(
      "http://localhost:3001/api/auth/signup/biometric",
      cbor.encode({
        rawId: credential.rawId,
        type: credential.type,
        response: {
          attestationObject: credential.response.attestationObject,
          clientDataJSON: credential.response.clientDataJSON,
        },
      }),
      {
        headers: {
          "content-type": "application/cbor",
          Accept: "application/cbor",
        },
        responseType: "arraybuffer",
      }
    ); */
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
        <button onClick={(e) => genKey(e)}>Get challenge</button>
      </div>
    </Main>
  );
};
