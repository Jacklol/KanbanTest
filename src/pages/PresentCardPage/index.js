import { useState } from 'react';
import { Checkbox, FooterDropdown, Main, SearchCard } from '../../components';
import { Icon } from '../../components/Icon';
import { px } from '../../constants/Px';
import { TypesIcon } from '../../types/TypesIcon';
import { presentCard, sort } from '../../constants/Component';

export const PresentCardPage = () => {
  const [selectedOption, setSelectedOption] = useState('default');
  const [show, setShow] = useState(true);
  const handleOptionChange = (e) => setSelectedOption(e.target.value);

  return (
    <Main title='Вручить карту' light>
      <div
        style={{
          gap: px(39),
        }}
        className='flex flex-col'
      >
        <div    className=' footer__dropdowns '
          style={{
            background: 'white',
          }}>
          {presentCard.map((item) => (
            <FooterDropdown
              label={item.label}
              isDropdownIcon={item.isDropdownIcon}
              color={'#000'}
              value={item.value}
              options={item.option}
              optionsColorBlack
              labelFontSize={item.labelFontSize || 15}
              labelLineHeight={item.labelLineHeight || 20}
              fill={'black'}
              paddingTop={item.paddingTop || 24}
              paddingBottom={item.paddingBottom || 26}
              borderBottom
              fontSize={15}
              lineHeight={20}
            />
          ))}
        </div>
      </div>
    </Main>
  );
};
