import React, { useState } from 'react';
import { Button, Main } from '../../components';
import { px } from '../../constants/Px';
import { appealsPage } from '../../constants/Component';
import { useDispatch } from 'react-redux';
import { addAppeal } from '../../actions/appeal/thunks/add-appeal';
import { Icon } from '../../components/Icon';
import { TypesIcon } from '../../types/TypesIcon';

export const AppealsPage = () => {
  const dispatch = useDispatch();
  const [isOpen, setIsOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState();
  const [text, setText] = useState('');

  function select(e) {
    appealsPage.map((elem) => {
      if (e === elem?.id) setSelectedOption(elem?.title);
    });
    setIsOpen(false);
  }

  function mainSelect() {
    if (isOpen) {
      setSelectedOption(appealsPage[0]?.title);
    }
    setIsOpen(!isOpen);
  }

  const handleChange = (e) => {
    setText(e.target.value);
  };

  const onSubmit = (e) => {
    e.preventDefault();
    try {
      dispatch(addAppeal({ department: selectedOption, appealMessage: text }));
    } catch (error) {}
  };

  return (
    <Main title='Обращения' light>
      <div
        style={{
          paddingTop: px(18),
        }}
      >
        <div
          className='  flex flex-row justify-between items-center border-solid border-[1px] border-black border-opacity-30'
          onClick={mainSelect}
          style={{
            height: isOpen ? px(65) : px(60),
            paddingLeft: px(18),
            paddingRight: px(18),
          }}
        >
          <p
            className='font-normal'
            style={{
              fontSize: px(20),
              lineHeight: px(26),
            }}
          >
            {isOpen ? appealsPage[0].title : selectedOption ? selectedOption : 'Создать обращение'}
          </p>
          {!isOpen && (
            <Icon
              width={px(8)}
              height={px(6)}
              viewBox='0 0 8 6'
              type={TypesIcon.ARROWDOWN}
            />
          )}
        </div>
      </div>
      {isOpen &&
        appealsPage?.map(
          (item) =>
            item?.id !== 1 && (
              <div>
                <div
                  className=' flex flex-row justify-start items-center border-solid border-[1px] border-black border-opacity-30'
                  onClick={() => select(item?.id)}
                  style={{
                    height: item?.id !== appealsPage?.length ? px(70) : px(65),
                    paddingLeft: px(18),
                    paddingRight: px(18),
                  }}
                >
                  <p
                    style={{
                      fontSize: px(20),
                      lineHeight: px(26),
                    }}
                    className='font-normal'
                  >
                    {item.title}
                  </p>
                </div>
              </div>
            ),
        )}
      {selectedOption && !isOpen && (
        <form
          onSubmit={onSubmit}
          style={{
            paddingTop: px(10),
          }}
        >
          <textarea
            className='border-solid border-[1px] border-black border-opacity-30 w-full resize-none font-normal'
            style={{
              height: px(130),
              fontSize: px(20),
              lineHeight: px(26),
              paddingLeft: px(10),
            }}
            placeholder='Ваше сообщение...'
            value={text}
            onChange={handleChange}
          />
          <Button
            type='submit'
            fontSize={24}
            lineHeight={32}
            height={60}
            borderRadius={0}
            marginTop={7}
            disabled={!text?.length}
            className='w-full'
          >
            Отправить
          </Button>
        </form>
      )}
    </Main>
  );
};
