import { useState } from 'react';
import { useNavigate } from 'react-router';

import { Button, Main, Switch } from '../../components';
import { px } from '../../constants/Px';

const FinancePage = () => {
  const navigate = useNavigate();
  const [toggle, setToggle] = useState(false);
  const [toggleOrganization, setToggleOrganization] = useState(true);

  const handleNavigate = () => {
    navigate('/finance/main');
  };
  return (
    <Main title="Финансы" light lineHeight={32} navigatePatch="/profile">
      <p
        className="font-normal"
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
        className="flex w-full items-center justify-between"
      >
        <p
          className="font-normal"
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
        className="flex w-full items-center justify-between"
      >
        <p
          className="font-normal"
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
        className="focus:shadow-outline w-full focus:outline-none"
        style={{
          padding: `0 ${px(17)}`,
        }}
      >
        Продолжить
      </Button>
    </Main>
  );
};


export default FinancePage;
