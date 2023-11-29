import { useState } from 'react';
import { Checkbox, Main, SearchCard } from '../../components';
import { Icon } from '../../components/Icon';
import { px } from '../../constants/Px';
import { TypesIcon } from '../../types/TypesIcon';
import { sort } from '../../constants/Component';

export const PresentCardPage = () => {
  const [selectedOption, setSelectedOption] = useState('default');
  const [show, setShow] = useState(true);
  const handleOptionChange = (e) => setSelectedOption(e.target.value);

  return (
    <Main  title='Вручить карту'>


      <div
        style={{
          gap: px(39),
        }}
        className='flex flex-col'
      >
        {sort.map((item) => (
          <div key={item?.id} className='flex items-center justify-between'>
            <p
              style={{
                fontSize: px(20),
                lineHeight: px(26),
              }}
              className='font-normal'
            >
              {item?.title}
            </p>
            <Checkbox
              margin
              checked={selectedOption === item?.value}
              value={item?.value}
              onChange={(e) => handleOptionChange(e)}
              style={{
                margin: '0px',
              }}
            />
          </div>
        ))}
      </div>

    </Main>
  );
};
