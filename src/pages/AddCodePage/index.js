import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { ButtonCastom } from '../../components/ButtonCastom';
import { Icon } from '../../components/Icon';
import FaceIdDot from '../../components/face-id-dot';
import { changeCodePageConstant, faceIdPageConstant } from '../../constants/Component';
import { px } from '../../constants/Px';
import { TypesButton } from '../../types/TypesButton';
import { TypesIcon } from '../../types/TypesIcon';
import { Main } from '../../components';

export const AddCodePage = () => {
  const dispatch = useDispatch();
  const [code, setCode] = useState('');

  const navigate = useNavigate();

  const [error, setError] = useState(null);

  const handleChangeCode = (value) => {
    if (code?.length < 4) {
      setCode(code + value);
    }
  };

  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <Main>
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
      <div className='flex justify-center'>
        <div
          className='grid justify-items-center'
          style={{
            gridTemplateColumns: `${px(24)} ${px(24)} ${px(24)}`,
            gridTemplateRows: `${px(55)} ${px(55)} ${px(55)}`,

            rowGap: `${px(9)}`,
            columnGap: ` ${px(64)}`,
          }}
        >
          {changeCodePageConstant.map((item) =>
            10 > item.id && item.id !== '0' ? (
              <ButtonCastom
                typeButton={TypesButton.NOCOLOR}
                type='submit'
                formId='form-add-address'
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
              </ButtonCastom>
            ) : (
              <div className='flex items-center'>
                {item?.isText ? (
                  <div
                    onClick={() => {
                      navigate('/login');
                    }}
                    className='flex flex-column items-center justify-center'
                    style={{
                      height: `${px(55)}`,
                      width: `${px(56)}`,
                    
                    }}
                  >
                    {item.value.split(' ').map((item) => (
                      
                        <p
                          className='text-[#0A84FE] font-normal'
                          style={{
                            fontSize: `${px(15)}`,
                            lineHeight: `${px(20)}`,
                          }}
                        >
                          {item}
                        </p>
                      
                ))}
                  </div>
                ) : item?.isIcon ? (
                  <Icon
                    type={TypesIcon.DELETECODE}
                    viewBox='0 0 40 40'
                    width={px(41)}
                    height={px(41)}
            
                    onClick={() => {
                      setCode(code.slice(0, -1));
                    }}
                  />
                ) : (
                  <div
                    style={{
                      fontSize: `${px(42)}`,
                      lineHeight: `${px(55)}`,          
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
    </Main>
  );
};
