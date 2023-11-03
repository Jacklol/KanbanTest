import { Checkbox, Main, StyledButton, Switch } from '../../components';
import { px } from '../../constants/Px';
import React, { useState } from 'react';
import StyledInput from '../../components/styled-input';
import { Icon } from '../../components/Icon';
import { TypesIcon } from '../../types/TypesIcon';
import { addCardPageOptions } from '../../constants/Component';

export const FinancePage = () => {
  const [toggle, setToggle] = useState(false);
  const [toggleOrganization, setToggleOrganization] = useState(true);
  const finance = [''];
  return (
    <Main title={`Финансы`}>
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
          paddingBottom: px(22),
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
      <StyledButton onClick={()=>{}} bgColor='bg-[#0A84FE]'>
          {'Продолжить' }
        </StyledButton>
    </Main>
  );
};
