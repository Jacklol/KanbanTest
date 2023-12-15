import React, { useState } from 'react';
import { Button, Main, Switch } from '../../components';
import { px } from '../../constants/Px';
import { useNavigate } from 'react-router';

export const FinancePage = () => {
  const navigate = useNavigate();
  const [toggle, setToggle] = useState(false);
  const [toggleOrganization, setToggleOrganization] = useState(true);

  const handleNavigate = () => {
    navigate('/finance/main');
  };
  return (
    <Main title={`Финансы`} light lineHeight={32}   navigatePatch='/user-profile'>
      <p
        className='font-normal'
        style={{
          fontSize: px(15),
          lineHeight: px(20),
          paddingBottom: px(43),
        }}
      >
        Добавьте организацию и банковские реквизиты для приема платежей за ваши услуги и товары
      </p>

      <div
        style={{
          paddingBottom: px(39),
        }}
        className='flex justify-between w-full items-center'
      >
        <p
          className='font-normal'
          style={{
            fontSize: px(20),
            lineHeight: px(26),
          }}
        >
          Физическое лицо
        </p>
        <Switch toggle={toggle} setToggle={setToggle} />
      </div>
      <div
        style={{
          paddingBottom: px(24),
        }}
        className='flex justify-between w-full items-center'
      >
        <p
          className='font-normal'
          style={{
            fontSize: px(20),
            lineHeight: px(26),
          }}
        >
          НПД, ИП, ООО, АО, …
        </p>
        <Switch toggle={toggleOrganization} setToggle={setToggleOrganization} />
      </div>
      <Button
        onClick={handleNavigate}
        borderRadius={0}
        height={60}
        className='w-full focus:outline-none focus:shadow-outline'
        style={{
          padding: `0 ${px(17)}`,
        }}
      >
        Продолжить
      </Button>
    </Main>
  );
};
